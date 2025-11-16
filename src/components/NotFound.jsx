import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div style={{ 
      textAlign: 'center', 
      padding: '4rem 2rem',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
      <div style={{ fontSize: '6rem', marginBottom: '1rem' }}>🚗💨</div>
      
      <h1 style={{ 
        fontSize: '3rem', 
        marginBottom: '1rem', 
        color: '#333' 
      }}>
        404 - Page Not Found
      </h1>
      
      <p style={{ 
        fontSize: '1.2rem', 
        color: '#666', 
        marginBottom: '2rem',
        lineHeight: '1.6'
      }}>
        Oops! It looks like this page took a wrong turn and ended up in the digital junkyard. 
        The page you're looking for doesn't exist or may have been moved.
      </p>

      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        <Link to="/" className="btn">
          🏠 Go Home
        </Link>
        <Link to="/cars" className="btn btn-secondary">
          🚗 Browse Cars
        </Link>
        <Link to="/add-car" className="btn btn-secondary">
          ➕ Add a Car
        </Link>
      </div>

      <div style={{ 
        marginTop: '3rem', 
        padding: '2rem',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        border: '1px solid #e9ecef'
      }}>
        <h3 style={{ color: '#333', marginBottom: '1rem' }}>
          What can you do instead?
        </h3>
        <ul style={{ 
          textAlign: 'left', 
          color: '#666',
          lineHeight: '1.8',
          listStyle: 'none',
          padding: 0
        }}>
          <li>🏠 Visit our homepage to get started</li>
          <li>🔍 Browse our collection of cars</li>
          <li>➕ Add your own car to our listings</li>
          <li>⭐ Check out your favorite cars</li>
        </ul>
      </div>

      <div style={{ 
        marginTop: '2rem', 
        fontSize: '0.9rem', 
        color: '#999' 
      }}>
        If you believe this is an error, please check the URL or contact support.
      </div>
    </div>
  );
}

export default NotFound;
