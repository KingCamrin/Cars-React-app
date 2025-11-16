import React from 'react';
import { NavLink } from 'react-router-dom';
import { useCars } from '../hooks/useCars';

function NavBar() {
  const { cars, favoriteCars, loading } = useCars();

  return (
    <nav className="nav">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#646cff' }}>
            🚗 AutoMart
          </div>
          <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', margin: 0 }}>
            <li>
              <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
                🏠 Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/cars" className={({ isActive }) => isActive ? 'active' : ''}>
                🚗 Cars {!loading && `(${cars.length})`}
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/new" className={({ isActive }) => isActive ? 'active' : ''}>
                ➕ Add Car
              </NavLink>
            </li>
            {favoriteCars.length > 0 && (
              <li>
                <span style={{ color: '#ffd700' }}>
                  ⭐ Favorites ({favoriteCars.length})
                </span>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
