import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>🚌 Transport Pass Manager</h2>
      <div className="nav-links">
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/passes">All Passes</NavLink>
        <NavLink to="/add">Issue New Pass</NavLink>
      </div>
    </nav>
  );
}
