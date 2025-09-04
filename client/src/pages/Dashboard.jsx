import React, { useEffect, useMemo, useState } from 'react';
import ExpenseForm from '../components/ExpenseForm';
import ExpensesList from '../components/ExpensesList';
import api from '../api';
import { useSocket } from '../hooks/useSocket';
import { useSettings } from '../context/SettingsContext';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { Line, Bar, Pie } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend);

export default function Dashboard() {
  const [editing, setEditing] = useState(null);
  const [version, setVersion] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [monthly, setMonthly] = useState([]);
  const [byCategory, setByCategory] = useState([]);
  const [recent, setRecent] = useState([]);
  const [top5, setTop5] = useState([]);
  
  const { realtimeEnabled } = useSettings();
  const { socket, connected } = useSocket(realtimeEnabled);

  const onSaved = () => {
    setEditing(null);
    setVersion((v) => v + 1);
  };

  // pass key to force list reload on save
  const listKey = useMemo(() => `list-${version}`, [version]);

  async function refresh() {
    setLoading(true);
    setError('');
    try {
      const now = new Date();
      const year = now.getFullYear();
      const [mRes, cRes, rRes] = await Promise.all([
        api.get(`/api/analytics/monthly?year=${year}`),
        api.get('/api/analytics/by-category'),
        api.get('/api/expenses', { params: { from: new Date(Date.now() - 7*24*60*60*1000).toISOString() } })
      ]);
      const m = mRes.data || [];
      const c = cRes.data || [];
      const r = rRes.data || [];
      setMonthly(m);
      setByCategory(c);
      setRecent(r);
      // top 5 by amount desc from recent full list
      const allRes = await api.get('/api/expenses');
      const all = allRes.data || [];
      setTop5(all.sort((a,b)=> b.amount - a.amount).slice(0,5));
    } catch (e) {
      setError('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
    const id = setInterval(refresh, 60000);
    return () => clearInterval(id);
  }, [version]);

  // Socket.IO real-time updates
  useEffect(() => {
    if (!socket || !realtimeEnabled) return;

    const handleExpenseCreated = () => {
      setVersion((v) => v + 1); // Trigger refresh
    };

    const handleExpenseUpdated = () => {
      setVersion((v) => v + 1); // Trigger refresh
    };

    const handleExpenseDeleted = () => {
      setVersion((v) => v + 1); // Trigger refresh
    };

    socket.on('expense:created', handleExpenseCreated);
    socket.on('expense:updated', handleExpenseUpdated);
    socket.on('expense:deleted', handleExpenseDeleted);

    return () => {
      socket.off('expense:created', handleExpenseCreated);
      socket.off('expense:updated', handleExpenseUpdated);
      socket.off('expense:deleted', handleExpenseDeleted);
    };
  }, [socket, realtimeEnabled]);

  const monthLabels = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const monthlyExpenseData = useMemo(() => {
    const map = new Map(monthly.map(m => [m.month, m.expense || 0]));
    return monthLabels.map((_, idx) => map.get(idx+1) || 0);
  }, [monthly]);
  const monthlyIncomeData = useMemo(() => {
    const map = new Map(monthly.map(m => [m.month, m.income || 0]));
    return monthLabels.map((_, idx) => map.get(idx+1) || 0);
  }, [monthly]);
  const categoryLabels = useMemo(() => byCategory.map(c => c.category), [byCategory]);
  const categoryValues = useMemo(() => byCategory.map(c => c.expense || 0), [byCategory]);
  const sparkData = useMemo(() => {
    // group recent 7 days by date sum of expense only
    const sums = {};
    recent.filter(x => x.type === 'expense').forEach((x) => {
      const key = new Date(x.date).toISOString().slice(0,10);
      sums[key] = (sums[key] || 0) + Number(x.amount || 0);
    });
    const days = Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(Date.now() - (6 - i) * 24*60*60*1000);
      return d.toISOString().slice(0,10);
    });
    return { labels: days, values: days.map(d => sums[d] || 0) };
  }, [recent]);

  return (
    <div className="container">
      <h1>Dashboard</h1>
      <div className="row actions" style={{ marginBottom: 12 }}>
        <button onClick={refresh}>Refresh</button>
        {loading && <span style={{ marginLeft: 8 }}>Loading…</span>}
        {error && <span className="error" style={{ marginLeft: 8 }}>{error}</span>}
        {realtimeEnabled && (
          <span style={{ marginLeft: 8, fontSize: '12px', color: connected ? '#10b981' : '#ef4444' }}>
            {connected ? '🟢 Live' : '🔴 Offline'}
          </span>
        )}
      </div>
      <div className="grid two">
        <ExpenseForm editing={editing} onSaved={onSaved} onCancel={() => setEditing(null)} />
        <div>
          <ExpensesList key={listKey} onEdit={(e) => setEditing(e)} />
        </div>
      </div>

      <div className="grid two" style={{ marginTop: 24 }}>
        <div className="card">
          <h3>Monthly Expenses</h3>
          <div className="chart" data-cy="chart-monthly">
            <Line
            data={{
              labels: monthLabels,
              datasets: [{ label: 'Expense', data: monthlyExpenseData, borderColor: '#ef4444', backgroundColor: 'rgba(239,68,68,0.2)' }]
            }}
            options={{ responsive: true, maintainAspectRatio: false }}
          />
          </div>
        </div>
        <div className="card">
          <h3>Income vs Expense</h3>
          <div className="chart" data-cy="chart-income-expense">
            <Bar
            data={{
              labels: monthLabels,
              datasets: [
                { label: 'Income', data: monthlyIncomeData, backgroundColor: 'rgba(16,185,129,0.6)' },
                { label: 'Expense', data: monthlyExpenseData, backgroundColor: 'rgba(239,68,68,0.6)' }
              ]
            }}
            options={{ responsive: true, maintainAspectRatio: false }}
          />
          </div>
        </div>
      </div>

      <div className="grid two" style={{ marginTop: 24 }}>
        <div className="card">
          <h3>By Category</h3>
          <div className="chart" data-cy="chart-category">
            <Pie
            data={{
              labels: categoryLabels,
              datasets: [{ data: categoryValues, backgroundColor: ['#60a5fa','#f472b6','#34d399','#fbbf24','#c084fc','#f87171','#f59e0b','#10b981'] }]
            }}
          />
          </div>
        </div>
        <div className="card">
          <h3>Last 7 days (expense)</h3>
          <div className="chart chart-small" data-cy="chart-sparkline">
            <Line
              data={{ labels: sparkData.labels, datasets: [{ data: sparkData.values, borderColor: '#2563eb', pointRadius: 0, tension: 0.3 }] }}
              options={{ plugins: { legend: { display: false } }, scales: { x: { display: false }, y: { display: false } }, responsive: true, maintainAspectRatio: false }}
            />
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 24 }}>
        <h3>Top 5 Largest Expenses</h3>
        <table className="table" data-cy="table-top5">
          <thead>
            <tr><th>Description</th><th>Category</th><th>Date</th><th style={{ textAlign: 'right' }}>Amount</th></tr>
          </thead>
          <tbody>
            {top5.map((e) => (
              <tr key={e._id}>
                <td>{e.description}</td>
                <td>{e.category}</td>
                <td>{new Date(e.date).toLocaleDateString()}</td>
                <td style={{ textAlign: 'right' }}>{Number(e.amount).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


