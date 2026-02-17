import React from 'react';

// Point to the file in the public folder
const LOGO_URL = "/logo.png"; 

export default function Logo({ size = 'small', className = '' }) {
  // Define sizes
  const dimensions = size === 'large' ? '120px' : '40px';

  const styles = {
    width: dimensions,
    height: dimensions,
    borderRadius: '50%', 
    border: '2px solid rgba(255, 255, 255, 0.2)', 
    objectFit: 'cover',
    display: 'block',
    transition: 'transform 0.2s ease, border-color 0.2s ease' // Add smooth transition
  };

  return (
    <img 
      src={LOGO_URL} 
      alt="BitSavvy Logo" 
      style={styles} 
      className={className}
    />
  );
}