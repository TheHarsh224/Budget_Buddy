import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { AuthProvider } from '../../context/AuthContext';
import Dashboard from '../Dashboard';
import api from '../../api';

jest.mock('../../api');

function renderDash() {
  // Pretend logged in by seeding token
  localStorage.setItem('token', 't');
  return render(
    <AuthProvider>
      <Dashboard />
    </AuthProvider>
  );
}

test('renders charts when analytics data present', async () => {
  api.get
    .mockResolvedValueOnce({ data: [ { month: 1, income: 100, expense: 50 } ] }) // monthly
    .mockResolvedValueOnce({ data: [ { category: 'Food', income: 0, expense: 30 } ] }) // by-category
    .mockResolvedValueOnce({ data: [] }) // recent
    .mockResolvedValueOnce({ data: [] }); // all for top5

  renderDash();
  await waitFor(() => {
    expect(screen.getByTestId('chart-monthly') || screen.getByText(/Monthly Expenses/i)).toBeTruthy();
  });
});


