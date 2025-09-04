import React, { useEffect, useMemo, useState } from 'react';
import api from '../api';

const initial = { description: '', amount: '', category: '', date: '', type: 'expense' };

export default function ExpenseForm({ editing, onSaved, onCancel }) {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editing) {
      setForm({
        description: editing.description || '',
        amount: editing.amount?.toString() || '',
        category: editing.category || '',
        date: editing.date ? new Date(editing.date).toISOString().slice(0, 10) : '',
        type: editing.type || 'expense'
      });
    } else {
      setForm(initial);
    }
  }, [editing]);

  const isEdit = useMemo(() => Boolean(editing && editing._id), [editing]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = {
        description: form.description,
        amount: Number(form.amount),
        category: form.category,
        date: form.date ? new Date(form.date).toISOString() : undefined,
        type: form.type
      };
      let res;
      if (isEdit) {
        res = await api.put(`/api/expenses/${editing._id}`, payload);
      } else {
        res = await api.post('/api/expenses', payload);
      }
      onSaved?.(res.data);
      if (!isEdit) setForm(initial);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="card form-grid">
      <div className="row">
        <label>Description
          <input data-cy="input-description" data-testid="input-description" name="description" value={form.description} onChange={onChange} required />
        </label>
      </div>
      <div className="row two">
        <label>Amount
          <input data-cy="input-amount" data-testid="input-amount" type="number" step="0.01" name="amount" value={form.amount} onChange={onChange} required />
        </label>
        <label>Category
          <input data-cy="input-category" data-testid="input-category" name="category" value={form.category} onChange={onChange} required />
        </label>
      </div>
      <div className="row two">
        <label>Date
          <input data-cy="input-date" data-testid="input-date" type="date" name="date" value={form.date} onChange={onChange} />
        </label>
        <label>Type
          <select data-cy="input-type" data-testid="input-type" name="type" value={form.type} onChange={onChange}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </label>
      </div>
      {error && <div className="error" role="alert">{error}</div>}
      <div className="row actions">
        <button data-cy="btn-add-expense" data-testid="btn-add-expense" type="submit" disabled={loading}>{isEdit ? 'Update' : 'Add'}
          {loading ? '…' : ''}
        </button>
        {isEdit && <button type="button" onClick={onCancel} className="secondary">Cancel</button>}
      </div>
    </form>
  );
}


