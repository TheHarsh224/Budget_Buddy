import { renderHook } from '@testing-library/react';
import { useSocket } from '../../hooks/useSocket';

// Mock socket.io-client
jest.mock('socket.io-client', () => ({
  io: jest.fn(() => ({
    on: jest.fn(),
    off: jest.fn(),
    disconnect: jest.fn()
  }))
}));

test('connects to socket when enabled', () => {
  const { result } = renderHook(() => useSocket(true));
  
  expect(result.current.socket).toBeTruthy();
  expect(result.current.connected).toBe(false);
});

test('does not connect when disabled', () => {
  const { result } = renderHook(() => useSocket(false));
  
  expect(result.current.socket).toBeNull();
  expect(result.current.connected).toBe(false);
});
