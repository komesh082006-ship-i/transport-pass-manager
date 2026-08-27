import React from 'react';
import { Link } from 'react-router-dom';

export default function PassCard({ pass, onDelete }) {
  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>{pass.studentName}</h3>
        <span className={`status-badge status-${pass.status.toLowerCase()}`}>
          {pass.status}
        </span>
      </div>
      <p style={{ marginTop: '0.5rem' }}><strong>Pass ID:</strong> {pass.id}</p>
      <p><strong>Route:</strong> {pass.route}</p>
      <p><strong>Valid Until:</strong> {pass.validUntil}</p>
      <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
        <Link to={`/passes/${pass.id}`} className="btn btn-primary">Details</Link>
        <Link to={`/edit/${pass.id}`} className="btn btn-warning">Edit</Link>
        <button onClick={() => onDelete(pass.id)} className="btn btn-danger">Delete</button>
      </div>
    </div>
  );
}
