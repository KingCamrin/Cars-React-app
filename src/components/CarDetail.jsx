import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCars } from '../hooks/useCars';

function CarDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { 
    findCarById, 
    removeCar, 
    isFavorite, 
    toggleCarFavorite,
    loading,
    cars
  } = useCars();
  
  const [car, setCar] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const foundCar = findCarById(id);
    if (foundCar) {
      setCar(foundCar);
    }
  }, [id, findCarById, cars]);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const result = await removeCar(parseInt(id));
      if (result.success) {
        navigate('/cars', { replace: true });
      } else {
        console.error('Error deleting car:', result.error);
        setIsDeleting(false);
      }
    } catch (error) {
      console.error('Error deleting car:', error);
      setIsDeleting(false);
    }
  };

  const handleFavoriteToggle = () => {
    toggleCarFavorite(parseInt(id));
  };

  if (loading) {
    return <div className="loading">Loading car details...</div>;
  }

  if (!car) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <h2>Car Not Found</h2>
        <p>The car you're looking for doesn't exist.</p>
        <Link to="/cars" className="btn">
          Back to Cars List
        </Link>
      </div>
    );
  }

  const isCarFavorite = isFavorite(car.id);

  return (
    <div className="car-detail">
      {/* Breadcrumb */}
      <nav style={{ marginBottom: '2rem', color: '#666' }}>
        <Link to="/" style={{ color: '#646cff' }}>Home</Link>
        {' > '}
        <Link to="/cars" style={{ color: '#646cff' }}>Cars</Link>
        {' > '}
        <span>{car.make} {car.model}</span>
      </nav>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '3rem',
        '@media (max-width: 768px)': {
          gridTemplateColumns: '1fr'
        }
      }}>
        {/* Car Image */}
        <div>
          <img 
            src={car.image} 
            alt={`${car.make} ${car.model}`}
            style={{
              width: '100%',
              height: '400px',
              objectFit: 'cover',
              borderRadius: '8px'
            }}
          />
        </div>

        {/* Car Details */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <h1 style={{ margin: 0, color: '#333' }}>
              {car.make} {car.model}
            </h1>
            <button
              onClick={handleFavoriteToggle}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                padding: '5px'
              }}
              title={isCarFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              {isCarFavorite ? '⭐' : '☆'}
            </button>
          </div>

          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#646cff', marginBottom: '2rem' }}>
            ${car.price.toLocaleString()}
          </div>

          {/* Car Specifications */}
          <div className="card" style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', color: '#333' }}>Specifications</h3>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '1fr 1fr', 
              gap: '1rem' 
            }}>
              <div>
                <strong>Year:</strong> {car.year}
              </div>
              <div>
                <strong>Color:</strong> {car.color}
              </div>
              <div>
                <strong>Mileage:</strong> {car.mileage.toLocaleString()} miles
              </div>
              <div>
                <strong>Make:</strong> {car.make}
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <strong>Model:</strong> {car.model}
              </div>
            </div>
          </div>

          {/* Description */}
          {car.description && (
            <div className="card" style={{ marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1rem', color: '#333' }}>Description</h3>
              <p style={{ lineHeight: '1.6', color: '#666' }}>
                {car.description}
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link 
              to={`/admin/edit/${car.id}`} 
              className="btn" 
              style={{ flex: 1, textAlign: 'center' }}
            >
              ✏️ Edit Car
            </Link>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="btn btn-danger"
              disabled={isDeleting}
              style={{ flex: 1 }}
            >
              {isDeleting ? 'Deleting...' : '🗑️ Delete Car'}
            </button>
          </div>

          <div style={{ marginTop: '1rem' }}>
            <Link to="/cars" className="btn btn-secondary" style={{ width: '100%' }}>
              ← Back to Cars List
            </Link>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div className="card" style={{ 
            maxWidth: '400px', 
            width: '90%',
            backgroundColor: 'white'
          }}>
            <h3 style={{ marginBottom: '1rem', color: '#333' }}>
              Confirm Delete
            </h3>
            <p style={{ marginBottom: '2rem', color: '#666' }}>
              Are you sure you want to delete this {car.make} {car.model}? 
              This action cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="btn btn-secondary"
                style={{ flex: 1 }}
                disabled={isDeleting}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="btn btn-danger"
                style={{ flex: 1 }}
                disabled={isDeleting}
              >
                {isDeleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CarDetail;
