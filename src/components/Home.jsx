import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCars } from '../hooks/useCars';

function Home() {
  const { cars, favoriteCars, averagePrice, loading, apiAvailable } = useCars();
  const [storeInfo, setStoreInfo] = useState(null);

  useEffect(() => {
    fetch('http://localhost:6001/store_info/1')
      .then(response => response.json())
      .then(data => setStoreInfo(data))
      .catch(error => console.error('Error fetching store info:', error));
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="home">
      <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#333' }}>
          🚗 {storeInfo?.name || 'AutoMart'}
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '1rem' }}>
          {storeInfo?.description || 'Your one-stop destination for buying and selling cars'}
        </p>
        {storeInfo && (
          <div style={{ fontSize: '1rem', color: '#888', marginBottom: '2rem' }}>
            <p>📞 {storeInfo.phone_number} | 📧 {storeInfo.email}</p>
            <p>📍 {storeInfo.address}</p>
            <p>🕒 {storeInfo.hours}</p>
          </div>
        )}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/cars" className="btn">
            Browse Cars
          </Link>
          <Link to="/admin/new" className="btn btn-secondary">
            Sell Your Car
          </Link>
        </div>
      </header>

      <section className="stats" style={{ marginBottom: '3rem' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1rem' 
        }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#646cff', fontSize: '2rem' }}>{cars.length}</h3>
            <p>Cars Available</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#646cff', fontSize: '2rem' }}>{favoriteCars.length}</h3>
            <p>Your Favorites</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#646cff', fontSize: '2rem' }}>
              ${averagePrice.toLocaleString()}
            </h3>
            <p>Average Price</p>
          </div>
        </div>
      </section>

      {/* API Status Info */}
      {apiAvailable && (
        <section style={{ 
          backgroundColor: '#d4edda', 
          border: '1px solid #c3e6cb',
          borderRadius: '8px',
          padding: '1rem',
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#155724', marginBottom: '0.5rem' }}>
            🌐 Real-Time Car Data
          </h3>
          <p style={{ color: '#155724', margin: 0 }}>
            Connected to RapidAPI Car Database - Browse thousands of real car listings!
          </p>
        </section>
      )}

      <section className="features">
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#333' }}>
          Why Choose AutoMart?
        </h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '2rem' 
        }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
            <h3>Easy Search</h3>
            <p>Find your perfect car with our advanced search and filter options.</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⭐</div>
            <h3>Save Favorites</h3>
            <p>Keep track of cars you love with our favorites system.</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌐</div>
            <h3>Real API Data</h3>
            <p>Integrated with RapidAPI Car Database for authentic car information.</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💰</div>
            <h3>Smart Pricing</h3>
            <p>AI-powered price estimation based on year, make, and market data.</p>
          </div>
        </div>
      </section>

      {/* Featured Cars Section */}
      <section style={{ marginTop: '3rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#333' }}>
          🚗 Featured Cars - Browse Our Selection
        </h2>
        <div className="cars-grid">
          {cars.slice(0, 6).map(car => (
            <Link 
              key={car.id} 
              to={`/cars/${car.id}`} 
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="car-card">
                <img 
                  src={car.image} 
                  alt={`${car.make} ${car.model}`}
                  className="car-image"
                />
                <div className="car-info">
                  <h3 className="car-title">{car.make} {car.model}</h3>
                  <p className="car-year">{car.year}</p>
                  <p className="car-price">${car.price.toLocaleString()}</p>
                  <p className="car-mileage">{car.mileage.toLocaleString()} miles</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/cars" className="btn">
            Browse All Cars ({cars.length} available)
          </Link>
        </div>
      </section>

      {/* Sell Your Car Section */}
      <section style={{ 
        marginTop: '3rem',
        backgroundColor: '#f8f9fa',
        padding: '2rem',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <h2 style={{ marginBottom: '1rem', color: '#333' }}>
          💰 Want to Sell Your Car?
        </h2>
        <p style={{ marginBottom: '2rem', color: '#666', fontSize: '1.1rem' }}>
          List your car with us and reach thousands of potential buyers!
        </p>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📝</div>
            <h4>Easy Listing</h4>
            <p>Quick and simple form to list your car</p>
          </div>
          <div>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📸</div>
            <h4>Photo Upload</h4>
            <p>Add photos to showcase your vehicle</p>
          </div>
          <div>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎯</div>
            <h4>Smart Pricing</h4>
            <p>AI-powered price suggestions</p>
          </div>
        </div>
        <Link to="/admin/new" className="btn btn-primary" style={{ fontSize: '1.1rem' }}>
          List Your Car Now
        </Link>
      </section>

      {favoriteCars.length > 0 && (
        <section style={{ marginTop: '3rem' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#333' }}>
            ⭐ Your Favorite Cars
          </h2>
          <div className="cars-grid">
            {favoriteCars.slice(0, 3).map(car => (
              <Link 
                key={car.id} 
                to={`/cars/${car.id}`} 
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div className="car-card">
                  <img 
                    src={car.image} 
                    alt={`${car.make} ${car.model}`}
                    className="car-image"
                  />
                  <div className="car-info">
                    <h3 className="car-title">{car.make} {car.model}</h3>
                    <p className="car-year">{car.year}</p>
                    <p className="car-price">${car.price.toLocaleString()}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {favoriteCars.length > 3 && (
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <Link to="/cars" className="btn">
                View All Favorites
              </Link>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default Home;
