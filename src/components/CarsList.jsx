import React, { useState } from 'react';
import { useCars } from '../hooks/useCars';
import CarCard from './CarCard';

function CarsList() {
  const {
    cars,
    allCars,
    loading,
    error,
    search,
    sort,
    filter,
    clearFilters,
    searchTerm,
    sortBy,
    filterBy
  } = useCars();

  const [showFilters, setShowFilters] = useState(false);

  if (loading) {
    return <div className="loading">Loading cars...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="cars-list">
      <header style={{ marginBottom: '2rem' }}>
        <h1>Cars Available ({cars.length} of {allCars.length})</h1>
        
        {/* Search Bar */}
        <div style={{ marginBottom: '1rem' }}>
          <input
            type="text"
            placeholder="Search by make, model, or color..."
            value={searchTerm}
            onChange={(e) => search(e.target.value)}
            className="form-control"
            style={{ maxWidth: '400px', margin: '0 auto' }}
          />
        </div>

        {/* Filters Toggle */}
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn btn-secondary"
          >
            {showFilters ? 'Hide Filters' : 'Show Filters'} 🔽
          </button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="card" style={{ marginBottom: '1rem' }}>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '1rem',
              alignItems: 'end'
            }}>
              {/* Sort By */}
              <div className="form-group">
                <label htmlFor="sortBy">Sort By:</label>
                <select
                  id="sortBy"
                  value={sortBy}
                  onChange={(e) => sort(e.target.value)}
                  className="form-control"
                >
                  <option value="make">Make (A-Z)</option>
                  <option value="price-low">Price (Low to High)</option>
                  <option value="price-high">Price (High to Low)</option>
                  <option value="year">Year (Newest First)</option>
                  <option value="mileage">Mileage (Low to High)</option>
                </select>
              </div>

              {/* Filter By */}
              <div className="form-group">
                <label htmlFor="filterBy">Filter By:</label>
                <select
                  id="filterBy"
                  value={filterBy}
                  onChange={(e) => filter(e.target.value)}
                  className="form-control"
                >
                  <option value="all">All Cars</option>
                  <option value="favorites">Favorites Only</option>
                  <option value="under30k">Under $30,000</option>
                  <option value="over50k">Over $50,000</option>
                  <option value="recent">2022+ Models</option>
                </select>
              </div>

              {/* Clear Filters */}
              <div className="form-group">
                <button
                  onClick={clearFilters}
                  className="btn btn-secondary"
                  style={{ width: '100%' }}
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Cars Grid */}
      {cars.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <h3>No cars found</h3>
          <p>Try adjusting your search or filter criteria.</p>
          <button onClick={clearFilters} className="btn">
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="cars-grid">
          {cars.map(car => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
}

export default CarsList;
