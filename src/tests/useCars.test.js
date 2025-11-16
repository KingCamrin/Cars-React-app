import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useCars } from '../hooks/useCars';

// Mock fetch globally
global.fetch = vi.fn();

describe('useCars hook', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('should initialize with default values', () => {
    // Mock successful fetch
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => []
    });

    const { result } = renderHook(() => useCars());
    
    expect(result.current.loading).toBe(true); // Initially loading
    expect(result.current.searchTerm).toBe('');
    expect(result.current.sortBy).toBe('make');
    expect(result.current.filterBy).toBe('all');
  });

  it('should fetch cars on mount', async () => {
    const mockCars = [
      { id: 1, name: 'Honda Civic', make: 'Honda', model: 'Civic', year: 2020, price: 20000 }
    ];

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockCars
    });

    const { result } = renderHook(() => useCars());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.cars).toEqual(mockCars);
    expect(fetch).toHaveBeenCalledWith('http://localhost:6001/cars');
  });

  it('should update search term', async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => []
    });

    const { result } = renderHook(() => useCars());
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    act(() => {
      result.current.search('Toyota');
    });
    
    expect(result.current.searchTerm).toBe('Toyota');
  });

  it('should update sort criteria', async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => []
    });

    const { result } = renderHook(() => useCars());
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    act(() => {
      result.current.sort('price-low');
    });
    
    expect(result.current.sortBy).toBe('price-low');
  });

  it('should create a new car', async () => {
    const mockCar = { id: 1, name: 'Test Car', make: 'Test', model: 'Car' };
    
    // Initial fetch
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => []
    });

    // Create car request
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockCar
    });

    const { result } = renderHook(() => useCars());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    let createResult;
    await act(async () => {
      createResult = await result.current.createCar(mockCar);
    });

    expect(createResult.success).toBe(true);
    expect(fetch).toHaveBeenCalledWith('http://localhost:6001/cars', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(mockCar)
    });
  });
});
