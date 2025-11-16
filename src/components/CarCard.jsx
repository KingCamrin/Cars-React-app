import React from 'react';
import { Link } from 'react-router-dom';
import { useCars } from '../hooks/useCars';

function CarCard({ car }) {
  const { isFavorite, toggleCarFavorite } = useCars();
  const isCarFavorite = isFavorite(car.id);

  const handleFavoriteClick = (e) => {
    e.preventDefault(); // Prevent navigation when clicking favorite
    e.stopPropagation();
    toggleCarFavorite(car.id);
  };

  return (
    <div className="car-card">
      <div style={{ position: 'relative' }}>
        <img 
          src={car.image} 
          alt={`${car.make} ${car.model}`}
          className="car-image"
        />
        <button
          onClick={handleFavoriteClick}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            background: 'rgba(255, 255, 255, 0.9)',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            cursor: 'pointer',
            fontSize: '1.2rem',
            transition: 'all 0.2s'
          }}
          title={isCarFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isCarFavorite ? '⭐' : '☆'}
        </button>
      </div>
      
      <div className="car-info">
        <h3 className="car-title">{car.make} {car.model}</h3>
        <p className="car-year">{car.year} • {car.color}</p>
        <p style={{ color: '#666', marginBottom: '10px', fontSize: '0.9rem' }}>
          {car.mileage.toLocaleString()} miles
        </p>
        <p className="car-price">${car.price.toLocaleString()}</p>
        
        <div style={{ 
          display: 'flex', 
          gap: '10px', 
          marginTop: '15px',
          justifyContent: 'space-between'
        }}>
          <Link 
            to={`/cars/${car.id}`} 
            className="btn"
            style={{ flex: 1, textAlign: 'center', fontSize: '0.9rem' }}
          >
            View Details
          </Link>
          <Link 
            to={`/admin/edit/${car.id}`} 
            className="btn btn-secondary"
            style={{ fontSize: '0.9rem' }}
          >
            Edit
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CarCard;
