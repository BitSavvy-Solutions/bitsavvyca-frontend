import React from 'react';

const LOGO_URL = "https://media.licdn.com/dms/image/v2/D4E0BAQH1EcGqHpN4uw/company-logo_200_200/B4EZros5xfIoAI-/0/1764840676800?e=2147483647&v=beta&t=L5ZmvwZYkoxZgYoS-wuojhBSp0R9oP7hEBWr_p4c40U";

export default function Logo({ size = 'small', className = '' }) {
  // Define sizes
  const dimensions = size === 'large' ? '120px' : '40px';

  const styles = {
    width: dimensions,
    height: dimensions,
    borderRadius: '50%', // Circular
    border: '2px solid rgba(255, 255, 255, 0.2)', // Subtle border
    objectFit: 'cover',
    display: 'block'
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