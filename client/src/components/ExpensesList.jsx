import React, { useEffect, useState } from 'react';
import api from '../api';

export default function ExpensesList({ onEdit }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/api/expenses');
      setItems(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load expenses');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const onDelete = async (id) => {
    const prev = items;
    setItems((list) => list.filter((x) => x._id !== id));
    try {
      await api.delete(`/api/expenses/${id}`);
    } catch (e) {
      setItems(prev);
      setError('Delete failed');
    }
  };

  if (loading) return <div className="card">Loading expenses…</div>;
  if (error) return <div className="card error" role="alert">{error}</div>;

  return (
    <div className="card" data-cy="expenses-list">
      {items.length === 0 ? (
        <div>No expenses yet.</div>
      ) : (
        <ul className="list">
          {items.map((e) => (
            <li key={e._id} className="list-row">
              <div className="grow">
                <div className="title">{e.description}</div>
                <div className="sub">{new Date(e.date).toLocaleDateString()} • {e.category} • {e.type}</div>
              </div>
              <div className="amt">{Number(e.amount).toFixed(2)}</div>
              <div className="actions">
                <button onClick={() => onEdit?.(e)} className="secondary">Edit</button>
                <button onClick={() => onDelete(e._id)} className="danger">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


