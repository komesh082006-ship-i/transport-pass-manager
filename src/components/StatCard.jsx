import React from 'react';

export default function StatCard({ title, value, bgColor }) {
  return (
    <div className="card" style={{ borderLeft: `6px solid ${bgColor}` }}>
      <h3>{title}</h3>
      <p style={{ fontSize: '2rem', fontWeight: 'bold', marginTop: '0.5rem' }}>{value}</p>
    </div>
  );
}
