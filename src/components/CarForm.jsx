import React, { useState, useEffect, useId } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCars } from '../hooks/useCars';
import CarApiService from '../services/carApiService';

function CarForm({ mode }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { createCar, editCar, findCarById, cars, apiAvailable } = useCars();
  
  const isEditing = mode === 'edit';
  
  // useId for accessible form labels
  const nameId = useId();
  const makeId = useId();
  const modelId = useId();
  const yearId = useId();
  const priceId = useId();
  const colorId = useId();
  const mileageId = useId();
  const descriptionId = useId();
  const imageId = useId();
  const transmissionId = useId();
  const fuelTypeId = useId();
  
  const [formData, setFormData] = useState({
    name: '',
    make: '',
    model: '',
    year: new Date().getFullYear(),
    price: '',
    color: '',
    mileage: '',
    description: '',
    image: '',
    transmission: 'Automatic',
    fuel_type: 'Gasoline'
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [availableMakes, setAvailableMakes] = useState([]);
  const [loadingMakes, setLoadingMakes] = useState(false);

  // Load car data for editing
  useEffect(() => {
    if (isEditing) {
      const car = findCarById(id);
      if (car) {
        setFormData({
          name: car.name || `${car.make} ${car.model}`,
          make: car.make,
          model: car.model,
          year: car.year,
          price: car.price,
          color: car.color,
          mileage: car.mileage,
          description: car.description || '',
          image: car.image || '',
          transmission: car.transmission || 'Automatic',
          fuel_type: car.fuel_type || 'Gasoline'
        });
      } else {
        // Car not found, redirect to cars list
        navigate('/cars', { replace: true });
      }
    }
  }, [id, isEditing, findCarById, navigate, cars]);

  // Load available car makes
  useEffect(() => {
    const loadMakes = async () => {
      if (apiAvailable) {
        setLoadingMakes(true);
        try {
          const makes = await CarApiService.getCarMakes();
          setAvailableMakes(Array.isArray(makes) ? makes : []);
        } catch (error) {
          console.error('Failed to load makes:', error);
          setAvailableMakes(CarApiService.getPopularMakes());
        } finally {
          setLoadingMakes(false);
        }
      } else {
        setAvailableMakes(CarApiService.getPopularMakes());
      }
    };

    loadMakes();
  }, [apiAvailable]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.make.trim()) newErrors.make = 'Make is required';
    if (!formData.model.trim()) newErrors.model = 'Model is required';
    if (!formData.year || formData.year < 1900 || formData.year > new Date().getFullYear() + 1) {
      newErrors.year = 'Please enter a valid year';
    }
    if (!formData.price || formData.price <= 0) newErrors.price = 'Please enter a valid price';
    if (!formData.color.trim()) newErrors.color = 'Color is required';
    if (!formData.mileage || formData.mileage < 0) newErrors.mileage = 'Please enter valid mileage';
    if (!formData.image.trim()) newErrors.image = 'Image URL is required';
    
    // Validate image URL format
    if (formData.image && !isValidImageUrl(formData.image)) {
      newErrors.image = 'Please enter a valid image URL';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidImageUrl = (url) => {
    try {
      new URL(url);
      return /\.(jpg|jpeg|png|gif|webp)$/i.test(url) || url.includes('unsplash.com');
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      const carData = {
        ...formData,
        price: parseInt(formData.price),
        year: parseInt(formData.year),
        mileage: parseInt(formData.mileage)
      };
      
      let result;
      if (isEditing) {
        result = await editCar(parseInt(id), carData);
        if (result.success) {
          navigate(`/cars/${id}`);
        } else {
          setErrors({ submit: result.error });
        }
      } else {
        result = await createCar(carData);
        if (result.success) {
          navigate('/cars');
        } else {
          setErrors({ submit: result.error });
        }
      }
    } catch (error) {
      console.error('Error saving car:', error);
      setErrors({ submit: 'Failed to save car. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const suggestedImages = [
    'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1594736797933-d0380ba1b0b6?w=400&h=300&fit=crop'
  ];

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1980 + 2 }, (_, i) => currentYear + 1 - i);

  return (
    <div className="car-form">
      {/* Breadcrumb */}
      <nav style={{ marginBottom: '2rem', color: '#666' }}>
        <Link to="/" style={{ color: '#646cff' }}>Home</Link>
        {' > '}
        <Link to="/cars" style={{ color: '#646cff' }}>Cars</Link>
        {' > '}
        <span>{isEditing ? 'Edit Car' : 'Add New Car'}</span>
      </nav>

      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: '#333' }}>
          {isEditing ? '✏️ Edit Car' : '➕ Add New Car'}
        </h1>

        <form onSubmit={handleSubmit} className="card">
          {errors.submit && (
            <div className="error" style={{ marginBottom: '1rem' }}>
              {errors.submit}
            </div>
          )}

          {/* Car Name */}
          <div className="form-group">
            <label htmlFor={nameId}>Car Name *</label>
            <input
              type="text"
              id={nameId}
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`form-control ${errors.name ? 'error' : ''}`}
              placeholder="e.g., Honda Civic, Ford Mustang"
            />
            {errors.name && <small style={{ color: '#dc3545' }}>{errors.name}</small>}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {/* Make */}
            <div className="form-group">
              <label htmlFor={makeId}>Make *</label>
              {availableMakes.length > 0 ? (
                <select
                  id={makeId}
                  name="make"
                  value={formData.make}
                  onChange={handleChange}
                  className={`form-control ${errors.make ? 'error' : ''}`}
                  disabled={loadingMakes}
                >
                  <option value="">Select a make...</option>
                  {availableMakes.map(make => (
                    <option key={make} value={make}>{make}</option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  id={makeId}
                  name="make"
                  value={formData.make}
                  onChange={handleChange}
                  className={`form-control ${errors.make ? 'error' : ''}`}
                  placeholder="e.g., Toyota, BMW, Honda"
                />
              )}
              {loadingMakes && (
                <small style={{ color: '#666' }}>Loading makes from API...</small>
              )}
              {errors.make && <small style={{ color: '#dc3545' }}>{errors.make}</small>}
            </div>

            {/* Model */}
            <div className="form-group">
              <label htmlFor={modelId}>Model *</label>
              <input
                type="text"
                id={modelId}
                name="model"
                value={formData.model}
                onChange={handleChange}
                className={`form-control ${errors.model ? 'error' : ''}`}
                placeholder="e.g., Camry, X5, Civic"
              />
              {errors.model && <small style={{ color: '#dc3545' }}>{errors.model}</small>}
            </div>

            {/* Year */}
            <div className="form-group">
              <label htmlFor={yearId}>Year *</label>
              <select
                id={yearId}
                name="year"
                value={formData.year}
                onChange={handleChange}
                className={`form-control ${errors.year ? 'error' : ''}`}
              >
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
              {errors.year && <small style={{ color: '#dc3545' }}>{errors.year}</small>}
            </div>

            {/* Price */}
            <div className="form-group">
              <label htmlFor={priceId}>Price ($) *</label>
              <input
                type="number"
                id={priceId}
                name="price"
                value={formData.price}
                onChange={handleChange}
                className={`form-control ${errors.price ? 'error' : ''}`}
                placeholder="25000"
                min="0"
              />
              {errors.price && <small style={{ color: '#dc3545' }}>{errors.price}</small>}
            </div>

            {/* Color */}
            <div className="form-group">
              <label htmlFor={colorId}>Color *</label>
              <input
                type="text"
                id={colorId}
                name="color"
                value={formData.color}
                onChange={handleChange}
                className={`form-control ${errors.color ? 'error' : ''}`}
                placeholder="e.g., Black, White, Red"
              />
              {errors.color && <small style={{ color: '#dc3545' }}>{errors.color}</small>}
            </div>

            {/* Mileage */}
            <div className="form-group">
              <label htmlFor={mileageId}>Mileage (miles) *</label>
              <input
                type="number"
                id={mileageId}
                name="mileage"
                value={formData.mileage}
                onChange={handleChange}
                className={`form-control ${errors.mileage ? 'error' : ''}`}
                placeholder="50000"
                min="0"
              />
              {errors.mileage && <small style={{ color: '#dc3545' }}>{errors.mileage}</small>}
            </div>

            {/* Transmission */}
            <div className="form-group">
              <label htmlFor={transmissionId}>Transmission</label>
              <select
                id={transmissionId}
                name="transmission"
                value={formData.transmission}
                onChange={handleChange}
                className="form-control"
              >
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
                <option value="CVT">CVT</option>
                <option value="Single-Speed">Single-Speed</option>
              </select>
            </div>

            {/* Fuel Type */}
            <div className="form-group">
              <label htmlFor={fuelTypeId}>Fuel Type</label>
              <select
                id={fuelTypeId}
                name="fuel_type"
                value={formData.fuel_type}
                onChange={handleChange}
                className="form-control"
              >
                <option value="Gasoline">Gasoline</option>
                <option value="Electric">Electric</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Diesel">Diesel</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor={descriptionId}>Description</label>
            <textarea
              id={descriptionId}
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-control"
              rows="4"
              placeholder="Describe the car's condition, features, or any additional details..."
            />
          </div>

          {/* Image URL */}
          <div className="form-group">
            <label htmlFor={imageId}>Image URL *</label>
            <input
              type="url"
              id={imageId}
              name="image"
              value={formData.image}
              onChange={handleChange}
              className={`form-control ${errors.image ? 'error' : ''}`}
              placeholder="https://example.com/car-image.jpg"
            />
            {errors.image && <small style={{ color: '#dc3545' }}>{errors.image}</small>}
            
            {/* Suggested Images */}
            <div style={{ marginTop: '10px' }}>
              <small style={{ color: '#666' }}>Quick select:</small>
              <div style={{ display: 'flex', gap: '5px', marginTop: '5px', flexWrap: 'wrap' }}>
                {suggestedImages.map((url, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, image: url }))}
                    style={{
                      padding: '5px 10px',
                      fontSize: '12px',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      background: formData.image === url ? '#646cff' : 'white',
                      color: formData.image === url ? 'white' : '#333',
                      cursor: 'pointer'
                    }}
                  >
                    Sample {index + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Image Preview */}
            {formData.image && isValidImageUrl(formData.image) && (
              <div style={{ marginTop: '10px' }}>
                <img
                  src={formData.image}
                  alt="Preview"
                  style={{
                    width: '100%',
                    maxWidth: '200px',
                    height: '120px',
                    objectFit: 'cover',
                    borderRadius: '4px',
                    border: '1px solid #ddd'
                  }}
                />
              </div>
            )}
          </div>

          {/* Submit Buttons */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <Link
              to={isEditing ? `/cars/${id}` : '/cars'}
              className="btn btn-secondary"
              style={{ flex: 1, textAlign: 'center' }}
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="btn"
              disabled={isSubmitting}
              style={{ flex: 2 }}
            >
              {isSubmitting 
                ? (isEditing ? 'Updating...' : 'Adding...') 
                : (isEditing ? 'Update Car' : 'Add Car')
              }
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CarForm;
