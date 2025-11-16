import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import CarCard from '../components/CarCard';

// Mock the useCars hook
vi.mock('../hooks/useCars', () => ({
  useCars: vi.fn(() => ({
    isFavorite: vi.fn(() => false),
    toggleCarFavorite: vi.fn()
  }))
}));

const TestWrapper = ({ children }) => (
  <BrowserRouter>
    {children}
  </BrowserRouter>
);

const mockCar = {
  id: 1,
  name: 'Toyota Camry',
  make: 'Toyota',
  model: 'Camry',
  year: 2023,
  price: 28000,
  color: 'Silver',
  mileage: 15000,
  description: 'Test car',
  image: 'https://example.com/car.jpg'
};

describe('CarCard', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('renders car information correctly', () => {
    render(
      <TestWrapper>
        <CarCard car={mockCar} />
      </TestWrapper>
    );

    expect(screen.getByText('Toyota Camry')).toBeInTheDocument();
    expect(screen.getByText('2023 • Silver')).toBeInTheDocument();
    expect(screen.getByText('$28,000')).toBeInTheDocument();
    expect(screen.getByText('15,000 miles')).toBeInTheDocument();
  });

  it('displays favorite button', () => {
    render(
      <TestWrapper>
        <CarCard car={mockCar} />
      </TestWrapper>
    );

    const favoriteButton = screen.getByTitle(/Add to favorites/i);
    expect(favoriteButton).toBeInTheDocument();
    expect(favoriteButton).toHaveTextContent('☆');
  });

  it('has navigation links', () => {
    render(
      <TestWrapper>
        <CarCard car={mockCar} />
      </TestWrapper>
    );

    expect(screen.getByText('View Details')).toBeInTheDocument();
    expect(screen.getByText('Edit')).toBeInTheDocument();
  });
});
