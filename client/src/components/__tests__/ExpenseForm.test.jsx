import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ExpenseForm from '../../components/ExpenseForm';
import api from '../../api';

jest.mock('../../api');

test('requires description and amount', async () => {
  const onSaved = jest.fn();
  render(<ExpenseForm onSaved={onSaved} />);

  fireEvent.click(screen.getByRole('button', { name: /add/i }));
  expect(onSaved).not.toHaveBeenCalled();
});

test('submits payload', async () => {
  api.post.mockResolvedValueOnce({ data: { _id: '1' } });
  const onSaved = jest.fn();
  render(<ExpenseForm onSaved={onSaved} />);

  fireEvent.change(screen.getByTestId('input-description') || screen.getByLabelText(/description/i), { target: { name: 'description', value: 'Coffee' } });
  fireEvent.change(screen.getByTestId('input-amount') || screen.getByLabelText(/amount/i), { target: { name: 'amount', value: '3.5' } });
  fireEvent.change(screen.getByLabelText(/category/i), { target: { name: 'category', value: 'Food' } });
  fireEvent.click(screen.getByRole('button', { name: /add/i }));
});


