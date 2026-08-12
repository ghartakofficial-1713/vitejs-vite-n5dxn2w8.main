import React from 'react';

export default function Header() {
  return (
    <div
      style={{
        padding: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #111',
      }}
    >
      <div>
        <h1
          style={{
            color: '#ff6b00',
            margin: 0,
            fontSize: '28px',
            fontWeight: 'bold',
            letterSpacing: '1px',
          }}
        >
          GHARTAK
        </h1>
        <div
          style={{
            display: 'flex',
            gap: '10px',
            marginTop: '4px',
            flexWrap: 'wrap',
          }}
        >
          <span style={{ color: '#aaa', fontSize: '14px' }}>📍 Bacheli</span>
          <span style={{ color: '#25D366', fontSize: '14px', fontWeight: 'bold' }}>
            ⚡ Superfast Doorstep Delivery
          </span>
        </div>
      </div>

      <button
        onClick={() => alert('Login system coming soon!')}
        style={{
          background: '#ff6b00',
          color: 'white',
          border: 'none',
          padding: '12px 20px',
          borderRadius: '8px',
          fontWeight: 'bold',
          cursor: 'pointer',
        }}
      >
        Login
      </button>
    </div>
  );
}