import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

export default function PassDetails({ passes, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const pass = passes.find(p => p.id === id);

  if (!pass) return <h2>Pass Not Found</h2>;

  const handleDelete = () => {
    onDelete(pass.id);
    navigate('/passes');
  };

  return (
    <div className="card" style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <h2>Pass Details - {pass.id}</h2>
      <hr style={{ margin: '1rem 0' }} />
      <p style={{ margin: '0.5rem 0' }}><strong>Student Name:</strong> {pass.studentName}</p>
      <p style={{ margin: '0.5rem 0' }}><strong>Roll Number:</strong> {pass.rollNo}</p>
      <p style={{ margin: '0.5rem 0' }}><strong>Assigned Route:</strong> {pass.route}</p>
      <p style={{ margin: '0.5rem 0' }}><strong>Pass Type:</strong> {pass.passType}</p>
      <p style={{ margin: '0.5rem 0' }}><strong>Status:</strong> <span className={`status-badge status-${pass.status.toLowerCase()}`}>{pass.status}</span></p>
      <p style={{ margin: '0.5rem 0' }}><strong>Expiration Date:</strong> {pass.validUntil}</p>

      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem' }}>
        <Link to={`/edit/${pass.id}`} className="btn btn-warning">Edit Pass</Link>
        <button onClick={handleDelete} className="btn btn-danger">Delete Pass</button>
        <Link to="/passes" className="btn btn-secondary">Back to List</Link>
      </div>
    </div>
  );
}
