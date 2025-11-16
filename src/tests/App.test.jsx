import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from '../App';

// Mock the useCars hook
vi.mock('../hooks/useCars', () => ({
  useCars: vi.fn(() => ({
    cars: [],
    loading: false,
    error: null,
    favoriteCars: [],
    averagePrice: 0
  }))
}));

// Mock fetch globally
global.fetch = vi.fn();

const TestWrapper = ({ children }) => (
  <BrowserRouter>
    {children}
  </BrowserRouter>
);

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ id: 1, name: 'AutoMart' })
    });
  });

  it('renders without crashing', () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>
    );
  });

  it('displays the navigation bar', () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>
    );
    expect(screen.getByText(/Home/i)).toBeInTheDocument();
    expect(screen.getByText(/Cars/i)).toBeInTheDocument();
    expect(screen.getByText(/Add Car/i)).toBeInTheDocument();
  });
});
