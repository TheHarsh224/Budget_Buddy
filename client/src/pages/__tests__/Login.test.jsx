import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Login from '../../pages/Login';
import { AuthProvider } from '../../context/AuthContext';
import api from '../../api';

jest.mock('../../api');

function renderWithProviders() {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={["/login"]}>
        <Login />
      </MemoryRouter>
    </AuthProvider>
  );
}

test('submits login and stores token', async () => {
  api.post.mockResolvedValueOnce({ data: { token: 'fake-jwt' } });
  renderWithProviders();

  fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'a@b.com', name: 'email' } });
  fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: 'secret', name: 'password' } });
  fireEvent.click(screen.getByRole('button', { name: /login/i }));

  await waitFor(() => {
    expect(api.post).toHaveBeenCalledWith('/auth/login', { email: 'a@b.com', password: 'secret' });
    expect(localStorage.getItem('token')).toBe('fake-jwt');
  });
});


