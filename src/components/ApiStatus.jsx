import React from 'react';
import { useCars } from '../hooks/useCars';

function ApiStatus() {
  const { apiAvailable, loading, refreshCars, error } = useCars();

  const handleRefresh = async () => {
    await refreshCars();
  };

  return (
    <div style={{
      position: 'fixed',
      top: '10px',
      right: '10px',
      zIndex: 1000,
      background: apiAvailable ? '#d4edda' : '#f8d7da',
      border: `1px solid ${apiAvailable ? '#c3e6cb' : '#f5c6cb'}`,
      borderRadius: '4px',
      padding: '8px 12px',
      fontSize: '0.85rem',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div style={{
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        backgroundColor: apiAvailable ? '#28a745' : '#dc3545'
      }} />
      
      <span>
        {apiAvailable ? '🌐 RapidAPI Connected' : '📡 Using Local Data'}
      </span>
      
      <button
        onClick={handleRefresh}
        disabled={loading}
        style={{
          background: 'none',
          border: 'none',
          cursor: loading ? 'not-allowed' : 'pointer',
          padding: '2px 6px',
          borderRadius: '3px',
          fontSize: '0.8rem',
          opacity: loading ? 0.6 : 1
        }}
        title="Refresh car data"
      >
        {loading ? '⏳' : '🔄'}
      </button>

      {error && (
        <span style={{ 
          color: '#721c24', 
          fontSize: '0.75rem',
          marginLeft: '8px',
          maxWidth: '200px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap'
        }}>
          {error}
        </span>
      )}
    </div>
  );
}

export default ApiStatus;
