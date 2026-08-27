import React from 'react';
import StatCard from '../components/StatCard';

export default function Dashboard({ passes }) {
  const totalPasses = passes.length;
  const activePasses = passes.filter(p => p.status === 'Active').length;
  const expiredPasses = passes.filter(p => p.status === 'Expired').length;
  const pendingPasses = passes.filter(p => p.status === 'Pending').length;

  return (
    <div>
      <h1>Dashboard Overview</h1>
      <p style={{ margin: '0.5rem 0 1.5rem 0' }}>Welcome back, Student Manager: <strong>KOMESH R</strong></p>
      
      <div className="grid">
        <StatCard title="Total Passes Issued" value={totalPasses} bgColor="#2563eb" />
        <StatCard title="Active Passes" value={activePasses} bgColor="#166534" />
        <StatCard title="Pending Approvals" value={pendingPasses} bgColor="#f59e0b" />
        <StatCard title="Expired Passes" value={expiredPasses} bgColor="#ef4444" />
      </div>
    </div>
  );
}
