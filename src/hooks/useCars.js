import { useState, useEffect } from 'react';
import CarApiService from '../services/carApiService';

const JSON_SERVER_URL = 'http://localhost:6001';

// Custom hook for cars CRUD operations with RapidAPI integration
export function useCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [apiAvailable, setApiAvailable] = useState(false);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem('carFavorites') || '[]')
  );

  const [filteredCars, setFilteredCars] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('make');
  const [filterBy, setFilterBy] = useState('all');

  // Fetch cars from RapidAPI or fallback to JSON server
  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      setLoading(true);
      setError(null);

      // Check if RapidAPI is available
      const isApiAvailable = await CarApiService.checkApiAvailability();
      setApiAvailable(isApiAvailable);

      let carsData = [];

      if (isApiAvailable) {
        // Try to fetch from RapidAPI
        try {
          // Get a variety of popular car makes
          const popularMakes = ['Toyota', 'Honda', 'Ford', 'BMW', 'Mercedes-Benz'];
          const allCars = [];

          for (const make of popularMakes) {
            try {
              const makesCars = await CarApiService.searchCars({ 
                make, 
                limit: 10 
              });
              if (Array.isArray(makesCars)) {
                const transformedCars = makesCars.map((car, index) => 
                  CarApiService.transformApiCarData(car, allCars.length + index)
                );
                allCars.push(...transformedCars);
              }
            } catch (makeError) {
              console.warn(`Failed to fetch ${make} cars:`, makeError);
            }
          }

          if (allCars.length > 0) {
            carsData = allCars;
          } else {
            throw new Error('No cars returned from API');
          }
        } catch (apiError) {
          console.warn('RapidAPI failed, falling back to JSON server:', apiError);
          setApiAvailable(false);
        }
      }

      // Fallback to JSON server if RapidAPI is not available or failed
      if (!isApiAvailable || carsData.length === 0) {
        try {
          const response = await fetch(`${JSON_SERVER_URL}/cars`);
          if (!response.ok) {
            throw new Error('Failed to fetch cars from JSON server');
          }
          carsData = await response.json();
        } catch (jsonError) {
          console.error('JSON server also failed:', jsonError);
          // Use default data as last resort
          carsData = getDefaultCars();
        }
      }

      setCars(carsData);
    } catch (err) {
      setError(err.message);
      // Use default cars as fallback
      setCars(getDefaultCars());
    } finally {
      setLoading(false);
    }
  };

  // Default cars data as fallback
  const getDefaultCars = () => [
    {
      id: 'default-1',
      name: 'Toyota Camry',
      make: 'Toyota',
      model: 'Camry',
      year: 2023,
      price: 28000,
      mileage: 15000,
      color: 'Silver',
      transmission: 'Automatic',
      fuel_type: 'Gasoline',
      description: 'Reliable mid-size sedan with excellent fuel economy.',
      image: 'https://source.unsplash.com/400x300/?toyota-camry,car'
    },
    {
      id: 'default-2',
      name: 'Honda Civic',
      make: 'Honda',
      model: 'Civic',
      year: 2022,
      price: 24000,
      mileage: 18000,
      color: 'Blue',
      transmission: 'CVT',
      fuel_type: 'Gasoline',
      description: 'Compact car perfect for city driving.',
      image: 'https://source.unsplash.com/400x300/?honda-civic,car'
    }
  ];

  // Update filtered cars when cars, searchTerm, sortBy, or filterBy changes
  useEffect(() => {
    let result = [...cars];

    // Search filter
    if (searchTerm) {
      result = result.filter(car =>
        car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.color.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (filterBy !== 'all') {
      switch (filterBy) {
        case 'favorites':
          result = result.filter(car => favorites.includes(car.id));
          break;
        case 'under30k':
          result = result.filter(car => car.price < 30000);
          break;
        case 'over50k':
          result = result.filter(car => car.price > 50000);
          break;
        case 'recent':
          result = result.filter(car => car.year >= 2022);
          break;
        default:
          break;
      }
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'year':
          return b.year - a.year;
        case 'mileage':
          return a.mileage - b.mileage;
        case 'make':
        default:
          return a.make.localeCompare(b.make);
      }
    });

    setFilteredCars(result);
  }, [cars, searchTerm, sortBy, filterBy, favorites]);

  // CRUD operations - Always use JSON server for user-added cars
  const createCar = async (carData) => {
    try {
      // User-created cars always go to JSON server
      const response = await fetch(`${JSON_SERVER_URL}/cars`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...carData,
          id: `user-${Date.now()}`, // Prefix user-created cars
          source: 'user'
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to create car');
      }
      
      const newCar = await response.json();
      setCars(prev => [...prev, newCar]);
      return { success: true, data: newCar };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const editCar = async (id, carData) => {
    try {
      // Only allow editing user-created cars or cars in JSON server
      if (id.toString().startsWith('user-') || !apiAvailable) {
        const response = await fetch(`${JSON_SERVER_URL}/cars/${id}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(carData),
        });
        
        if (!response.ok) {
          throw new Error('Failed to update car');
        }
        
        const updatedCar = await response.json();
        setCars(prev => prev.map(car => car.id === updatedCar.id ? updatedCar : car));
        return { success: true, data: updatedCar };
      } else {
        // For API cars, just update locally (simulate edit)
        const updatedCar = { ...carData, id };
        setCars(prev => prev.map(car => car.id === id ? updatedCar : car));
        return { success: true, data: updatedCar };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const removeCar = async (id) => {
    try {
      // Only allow deleting user-created cars
      if (id.toString().startsWith('user-') || !apiAvailable) {
        const response = await fetch(`${JSON_SERVER_URL}/cars/${id}`, {
          method: 'DELETE',
        });
        
        if (!response.ok) {
          throw new Error('Failed to delete car');
        }
      }
      
      // Remove from local state regardless
      setCars(prev => prev.filter(car => car.id !== id && car.id !== parseInt(id)));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const findCarById = (id) => {
    return cars.find(car => car.id === parseInt(id));
  };

  const isFavorite = (id) => {
    return favorites.includes(id);
  };

  const toggleCarFavorite = (id) => {
    const updatedFavorites = favorites.includes(id)
      ? favorites.filter(favId => favId !== id)
      : [...favorites, id];
    
    setFavorites(updatedFavorites);
    localStorage.setItem('carFavorites', JSON.stringify(updatedFavorites));
  };

  // Search and filter functions
  const search = (term) => {
    setSearchTerm(term);
  };

  const sort = (criteria) => {
    setSortBy(criteria);
  };

  const filter = (criteria) => {
    setFilterBy(criteria);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSortBy('make');
    setFilterBy('all');
  };

  return {
    // Data
    cars: filteredCars,
    allCars: cars,
    loading,
    error,
    favorites,
    apiAvailable,
    
    // Search and filter state
    searchTerm,
    sortBy,
    filterBy,
    
    // CRUD operations
    createCar,
    editCar,
    removeCar,
    findCarById,
    
    // Favorites
    isFavorite,
    toggleCarFavorite,
    
    // Search and filter functions
    search,
    sort,
    filter,
    clearFilters,
    
    // API functions
    refreshCars: fetchCars,
    
    // Statistics
    totalCars: cars.length,
    favoriteCars: cars.filter(car => favorites.includes(car.id)),
    averagePrice: cars.length > 0 ? cars.reduce((sum, car) => sum + car.price, 0) / cars.length : 0,
  };
}
