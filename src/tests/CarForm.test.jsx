import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import CarForm from '../components/CarForm';

// Mock the useCars hook
vi.mock('../hooks/useCars', () => ({
  useCars: vi.fn(() => ({
    cars: [],
    createCar: vi.fn(() => Promise.resolve({ success: true })),
    editCar: vi.fn(() => Promise.resolve({ success: true })),
    findCarById: vi.fn(() => null)
  }))
}));

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useParams: () => ({})
  };
});

const TestWrapper = ({ children }) => (
  <BrowserRouter>
    {children}
  </BrowserRouter>
);

describe('CarForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders create form correctly', () => {
    render(
      <TestWrapper>
        <CarForm mode="create" />
      </TestWrapper>
    );

    expect(screen.getByText('➕ Add New Car')).toBeInTheDocument();
    expect(screen.getByLabelText(/Car Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Make/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Model/i)).toBeInTheDocument();
    expect(screen.getByText('Add Car')).toBeInTheDocument();
  });

  it('validates required fields', async () => {
    const user = userEvent.setup();
    
    render(
      <TestWrapper>
        <CarForm mode="create" />
      </TestWrapper>
    );

    const submitButton = screen.getByText('Add Car');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
      expect(screen.getByText('Make is required')).toBeInTheDocument();
      expect(screen.getByText('Model is required')).toBeInTheDocument();
    });
  });

  it('submits form with valid data', async () => {
    const mockCreateCar = vi.fn(() => Promise.resolve({ success: true }));
    const { useCars } = await import('../hooks/useCars');
    useCars.mockReturnValue({
      cars: [],
      createCar: mockCreateCar,
      editCar: vi.fn(),
      findCarById: vi.fn(() => null)
    });

    const user = userEvent.setup();
    
    render(
      <TestWrapper>
        <CarForm mode="create" />
      </TestWrapper>
    );

    // Fill out the form
    await user.type(screen.getByLabelText(/Car Name/i), 'Honda Civic');
    await user.type(screen.getByLabelText(/Make/i), 'Honda');
    await user.type(screen.getByLabelText(/Model/i), 'Civic');
    await user.type(screen.getByLabelText(/Price/i), '25000');
    await user.type(screen.getByLabelText(/Color/i), 'Blue');
    await user.type(screen.getByLabelText(/Mileage/i), '15000');
    await user.type(screen.getByLabelText(/Image URL/i), 'https://example.com/car.jpg');

    const submitButton = screen.getByText('Add Car');
    await user.click(submitButton);

    await waitFor(() => {
      expect(mockCreateCar).toHaveBeenCalledWith({
        name: 'Honda Civic',
        make: 'Honda',
        model: 'Civic',
        year: new Date().getFullYear(),
        price: 25000,
        color: 'Blue',
        mileage: 15000,
        description: '',
        image: 'https://example.com/car.jpg',
        transmission: 'Automatic',
        fuel_type: 'Gasoline'
      });
    });
  });

  it('uses useId for accessible form labels', () => {
    render(
      <TestWrapper>
        <CarForm mode="create" />
      </TestWrapper>
    );

    const nameInput = screen.getByLabelText(/Car Name/i);
    const makeInput = screen.getByLabelText(/Make/i);
    const modelInput = screen.getByLabelText(/Model/i);

    // Check that inputs have unique IDs that match their labels
    expect(nameInput.id).toBeTruthy();
    expect(makeInput.id).toBeTruthy();
    expect(modelInput.id).toBeTruthy();
    expect(nameInput.id).not.toBe(makeInput.id);
    expect(makeInput.id).not.toBe(modelInput.id);
  });
});
