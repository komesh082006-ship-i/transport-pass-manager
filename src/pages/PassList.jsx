import React, { useState } from 'react';
import PassCard from '../components/PassCard';

export default function PassList({ passes, onDelete }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const filteredPasses = passes.filter(pass => {
    const matchesSearch = pass.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          pass.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          pass.route.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || pass.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <h1>Transport Passes</h1>
      <div style={{ display: 'flex', gap: '1rem', margin: '1.5rem 0' }}>
        <input
          type="text"
          placeholder="Search by name, ID, or route..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ flex: 1, padding: '0.6rem', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <select 
          value={filterStatus} 
          onChange={(e) => setFilterStatus(e.target.value)}
          style={{ padding: '0.6rem', borderRadius: '4px', border: '1px solid #ccc' }}
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Pending">Pending</option>
          <option value="Expired">Expired</option>
        </select>
      </div>

      <div className="grid">
        {filteredPasses.length > 0 ? (
          filteredPasses.map(pass => (
            <PassCard key={pass.id} pass={pass} onDelete={onDelete} />
          ))
        ) : (
          <p>No transport passes found matching the criteria.</p>
        )}
      </div>
    </div>
  );
}
