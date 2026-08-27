import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import PassList from './pages/PassList';
import PassDetails from './pages/PassDetails';
import PassForm from './pages/PassForm';
import { initialPasses } from './data/initialPasses';

export default function App() {
  const [passes, setPasses] = useState(() => {
    const localData = localStorage.getItem('transport_passes');
    return localData ? JSON.parse(localData) : initialPasses;
  });

  useEffect(() => {
    localStorage.setItem('transport_passes', JSON.stringify(passes));
  }, [passes]);

  const handleSavePass = (passToSave) => {
    setPasses(prev => {
      const exists = prev.some(p => p.id === passToSave.id);
      if (exists) {
        return prev.map(p => p.id === passToSave.id ? passToSave : p);
      }
      return [...prev, passToSave];
    });
  };

  const handleDeletePass = (id) => {
    setPasses(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard passes={passes} />} />
          <Route path="/passes" element={<PassList passes={passes} onDelete={handleDeletePass} />} />
          <Route path="/passes/:id" element={<PassDetails passes={passes} onDelete={handleDeletePass} />} />
          <Route path="/add" element={<PassForm passes={passes} onSave={handleSavePass} />} />
          <Route path="/edit/:id" element={<PassForm passes={passes} onSave={handleSavePass} />} />
        </Routes>
      </div>
    </div>
  );
}
