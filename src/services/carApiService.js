import axios from 'axios';

// RapidAPI Configuration
const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY || 'your-rapidapi-key-here';
const RAPIDAPI_HOST = 'car-api2.p.rapidapi.com';
const BASE_URL = 'https://car-api2.p.rapidapi.com';

// Create axios instance with default headers
const carApi = axios.create({
  baseURL: BASE_URL,
  headers: {
    'X-RapidAPI-Key': RAPIDAPI_KEY,
    'X-RapidAPI-Host': RAPIDAPI_HOST,
    'Content-Type': 'application/json'
  }
});

/**
 * Car API Service
 * Handles all interactions with the RapidAPI Car API
 */
export class CarApiService {
  /**
   * Get all car makes
   * @returns {Promise<Array>} Array of car makes
   */
  static async getCarMakes() {
    try {
      const response = await carApi.get('/api/makes');
      return response.data;
    } catch (error) {
      console.error('Error fetching car makes:', error);
      throw new Error('Failed to fetch car makes');
    }
  }

  /**
   * Get car models for a specific make
   * @param {string} make - Car make (e.g., 'Toyota')
   * @returns {Promise<Array>} Array of car models
   */
  static async getCarModels(make) {
    try {
      const response = await carApi.get(`/api/models`, {
        params: { make }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching car models:', error);
      throw new Error(`Failed to fetch models for ${make}`);
    }
  }

  /**
   * Get car details by make and model
   * @param {string} make - Car make
   * @param {string} model - Car model
   * @returns {Promise<Object>} Car details
   */
  static async getCarDetails(make, model) {
    try {
      const response = await carApi.get(`/api/cars`, {
        params: { make, model }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching car details:', error);
      throw new Error(`Failed to fetch details for ${make} ${model}`);
    }
  }

  /**
   * Search cars by various parameters
   * @param {Object} params - Search parameters
   * @param {string} params.make - Car make
   * @param {string} params.model - Car model
   * @param {number} params.year - Car year
   * @param {string} params.type - Car type
   * @returns {Promise<Array>} Array of matching cars
   */
  static async searchCars(params = {}) {
    try {
      const response = await carApi.get('/api/cars', {
        params: {
          make: params.make,
          model: params.model,
          year: params.year,
          type: params.type,
          limit: params.limit || 50
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error searching cars:', error);
      throw new Error('Failed to search cars');
    }
  }

  /**
   * Get cars by year range
   * @param {number} startYear - Start year
   * @param {number} endYear - End year
   * @returns {Promise<Array>} Array of cars in year range
   */
  static async getCarsByYearRange(startYear, endYear) {
    try {
      const response = await carApi.get('/api/cars', {
        params: {
          year_min: startYear,
          year_max: endYear,
          limit: 50
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching cars by year range:', error);
      throw new Error(`Failed to fetch cars from ${startYear} to ${endYear}`);
    }
  }

  /**
   * Get popular car makes (fallback data if API is unavailable)
   * @returns {Array} Popular car makes
   */
  static getPopularMakes() {
    return [
      'Toyota', 'Honda', 'Ford', 'Chevrolet', 'Nissan', 
      'BMW', 'Mercedes-Benz', 'Audi', 'Volkswagen', 'Hyundai',
      'Kia', 'Mazda', 'Subaru', 'Lexus', 'Acura',
      'Infiniti', 'Cadillac', 'Lincoln', 'Buick', 'GMC'
    ];
  }

  /**
   * Transform API car data to our app format
   * @param {Object} apiCar - Car data from API
   * @param {number} index - Index for generating unique IDs
   * @returns {Object} Transformed car object
   */
  static transformApiCarData(apiCar, index = 0) {
    // Generate a reasonable price based on year and make
    const currentYear = new Date().getFullYear();
    const carAge = currentYear - (apiCar.year || 2020);
    const basePrices = {
      'BMW': 45000,
      'Mercedes-Benz': 50000,
      'Audi': 42000,
      'Lexus': 40000,
      'Acura': 35000,
      'Infiniti': 38000,
      'Cadillac': 45000,
      'Lincoln': 43000,
      'Toyota': 28000,
      'Honda': 26000,
      'Ford': 30000,
      'Chevrolet': 32000,
      'Nissan': 25000,
      'Hyundai': 23000,
      'Kia': 22000,
      'Mazda': 24000,
      'Subaru': 27000,
      'Volkswagen': 29000,
      'Buick': 35000,
      'GMC': 40000
    };

    const basePrice = basePrices[apiCar.make] || 25000;
    const depreciationRate = 0.15;
    const estimatedPrice = Math.max(
      basePrice * Math.pow(1 - depreciationRate, carAge),
      5000
    );

    // Generate random mileage based on age
    const avgMilesPerYear = 12000;
    const mileageVariation = 0.3;
    const baseMileage = carAge * avgMilesPerYear;
    const mileage = Math.max(
      baseMileage * (1 + (Math.random() - 0.5) * mileageVariation),
      0
    );

    return {
      id: apiCar.id || `api-${index}`,
      name: `${apiCar.make} ${apiCar.model}`,
      make: apiCar.make || 'Unknown',
      model: apiCar.model || 'Unknown',
      year: apiCar.year || new Date().getFullYear(),
      price: Math.round(estimatedPrice),
      mileage: Math.round(mileage),
      color: apiCar.color || this.getRandomColor(),
      transmission: apiCar.transmission || 'Automatic',
      fuel_type: apiCar.fuel_type || 'Gasoline',
      description: apiCar.description || `${apiCar.make} ${apiCar.model} in excellent condition.`,
      image: apiCar.image || this.getCarImageUrl(apiCar.make, apiCar.model)
    };
  }

  /**
   * Get a random car color
   * @returns {string} Random color
   */
  static getRandomColor() {
    const colors = [
      'Black', 'White', 'Silver', 'Gray', 'Red', 'Blue', 
      'Green', 'Brown', 'Gold', 'Yellow', 'Orange', 'Purple'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  /**
   * Generate a car image URL (using Unsplash)
   * @param {string} make - Car make
   * @param {string} model - Car model
   * @returns {string} Image URL
   */
  static getCarImageUrl(make, model) {
    const query = `${make}-${model}`.toLowerCase().replace(/\s+/g, '-');
    return `https://source.unsplash.com/400x300/?${query},car`;
  }

  /**
   * Check if API is available
   * @returns {Promise<boolean>} Whether API is available
   */
  static async checkApiAvailability() {
    try {
      await carApi.get('/api/makes', { timeout: 5000 });
      return true;
    } catch (error) {
      console.warn('RapidAPI Car API is not available:', error.message);
      return false;
    }
  }
}

export default CarApiService;
