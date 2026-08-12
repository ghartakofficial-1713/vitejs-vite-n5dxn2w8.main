import React from 'react';

interface BottomNavProps {
  activeTab: 'home' | 'orders' | 'partner' | 'profile';
  setActiveTab: (tab: 'home' | 'orders' | 'partner' | 'profile') => void;
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  return (
    <div
      style={{
        position: 'fixed',
        bottom: '0',
        left: '0',
        right: '0',
        background: '#111',
        display: 'flex',
        justifyContent: 'space-around',
        padding: '14px 10px',
        borderTop: '1px solid #222',
        boxShadow: '0 -5px 20px rgba(0,0,0,0.4)',
        zIndex: 1000,
      }}
    >
      {[
        { id: 'home', icon: '🏠' },
        { id: 'orders', icon: '📦' },
        { id: 'partner', icon: '🛵' },
        { id: 'profile', icon: '👤' },
      ].map((tab) => (
        <div
          key={tab.id}
          onClick={() => setActiveTab(tab.id as any)}
          style={{
            color: activeTab === tab.id ? '#ff6b00' : '#aaa',
            fontSize: activeTab === tab.id ? '26px' : '24px',
            background:
              activeTab === tab.id ? 'rgba(255,107,0,0.12)' : 'transparent',
            padding: '10px 18px',
            borderRadius: '14px',
            boxShadow:
              activeTab === tab.id ? '0 0 12px rgba(255,107,0,0.2)' : 'none',
            transition: 'all 0.2s ease',
            transform: activeTab === tab.id ? 'scale(1.15)' : 'scale(1)',
            cursor: 'pointer',
          }}
        >
          {tab.icon}
        </div>
      ))}
    </div>
  );
}
