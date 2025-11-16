import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CarsContext = createContext();

// Initial state
const initialState = {
  cars: [],
  loading: false,
  error: null,
  favorites: JSON.parse(localStorage.getItem('carFavorites') || '[]'),
};

// Actions
const ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_CARS: 'SET_CARS',
  SET_ERROR: 'SET_ERROR',
  ADD_CAR: 'ADD_CAR',
  UPDATE_CAR: 'UPDATE_CAR',
  DELETE_CAR: 'DELETE_CAR',
  TOGGLE_FAVORITE: 'TOGGLE_FAVORITE',
};

// Reducer
function carsReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload };
    
    case ACTIONS.SET_CARS:
      return { ...state, cars: action.payload, loading: false, error: null };
    
    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, loading: false };
    
    case ACTIONS.ADD_CAR:
      return { ...state, cars: [...state.cars, action.payload] };
    
    case ACTIONS.UPDATE_CAR:
      return {
        ...state,
        cars: state.cars.map(car =>
          car.id === action.payload.id ? action.payload : car
        ),
      };
    
    case ACTIONS.DELETE_CAR:
      return {
        ...state,
        cars: state.cars.filter(car => car.id !== action.payload),
      };
    
    case ACTIONS.TOGGLE_FAVORITE:
      const updatedFavorites = state.favorites.includes(action.payload)
        ? state.favorites.filter(id => id !== action.payload)
        : [...state.favorites, action.payload];
      
      localStorage.setItem('carFavorites', JSON.stringify(updatedFavorites));
      
      return { ...state, favorites: updatedFavorites };
    
    default:
      return state;
  }
}

// Sample cars data
const sampleCars = [
  {
    id: 1,
    make: 'Toyota',
    model: 'Camry',
    year: 2023,
    price: 28000,
    color: 'Silver',
    mileage: 15000,
    description: 'Reliable and fuel-efficient sedan with modern features.',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop'
  },
  {
    id: 2,
    make: 'BMW',
    model: 'X5',
    year: 2022,
    price: 65000,
    color: 'Black',
    mileage: 25000,
    description: 'Luxury SUV with premium interior and advanced technology.',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop'
  },
  {
    id: 3,
    make: 'Honda',
    model: 'Civic',
    year: 2023,
    price: 24000,
    color: 'Blue',
    mileage: 8000,
    description: 'Compact car perfect for city driving with excellent fuel economy.',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop'
  },
  {
    id: 4,
    make: 'Tesla',
    model: 'Model 3',
    year: 2023,
    price: 45000,
    color: 'White',
    mileage: 12000,
    description: 'Electric sedan with autopilot and impressive range.',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop'
  },
  {
    id: 5,
    make: 'Ford',
    model: 'F-150',
    year: 2022,
    price: 55000,
    color: 'Red',
    mileage: 35000,
    description: 'Heavy-duty pickup truck with excellent towing capacity.',
    image: 'https://images.unsplash.com/photo-1594736797933-d0380ba1b0b6?w=400&h=300&fit=crop'
  }
];

// Provider component
export function CarsProvider({ children }) {
  const [state, dispatch] = useReducer(carsReducer, initialState);

  // Load initial data
  useEffect(() => {
    const loadCars = () => {
      dispatch({ type: ACTIONS.SET_LOADING, payload: true });
      
      // Simulate API call
      setTimeout(() => {
        const storedCars = localStorage.getItem('cars');
        const cars = storedCars ? JSON.parse(storedCars) : sampleCars;
        
        // Save sample data if none exists
        if (!storedCars) {
          localStorage.setItem('cars', JSON.stringify(sampleCars));
        }
        
        dispatch({ type: ACTIONS.SET_CARS, payload: cars });
      }, 1000);
    };

    loadCars();
  }, []);

  // Actions
  const actions = {
    addCar: (car) => {
      const newCar = {
        ...car,
        id: Date.now(), // Simple ID generation
      };
      
      const updatedCars = [...state.cars, newCar];
      localStorage.setItem('cars', JSON.stringify(updatedCars));
      dispatch({ type: ACTIONS.ADD_CAR, payload: newCar });
    },

    updateCar: (car) => {
      const updatedCars = state.cars.map(c => c.id === car.id ? car : c);
      localStorage.setItem('cars', JSON.stringify(updatedCars));
      dispatch({ type: ACTIONS.UPDATE_CAR, payload: car });
    },

    deleteCar: (id) => {
      const updatedCars = state.cars.filter(car => car.id !== id);
      localStorage.setItem('cars', JSON.stringify(updatedCars));
      dispatch({ type: ACTIONS.DELETE_CAR, payload: id });
    },

    toggleFavorite: (id) => {
      dispatch({ type: ACTIONS.TOGGLE_FAVORITE, payload: id });
    },

    getCarById: (id) => {
      return state.cars.find(car => car.id === parseInt(id));
    },
  };

  const value = {
    ...state,
    ...actions,
  };

  return (
    <CarsContext.Provider value={value}>
      {children}
    </CarsContext.Provider>
  );
}

// Custom hook to use cars context
export function useCarsContext() {
  const context = useContext(CarsContext);
  if (!context) {
    throw new Error('useCarsContext must be used within a CarsProvider');
  }
  return context;
}
