import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function PassForm({ passes, onSave }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    id: '',
    studentName: '',
    rollNo: '',
    route: '',
    passType: 'Semester',
    status: 'Pending',
    validUntil: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (id) {
      const existing = passes.find(p => p.id === id);
      if (existing) setFormData(existing);
    } else {
      setFormData(prev => ({ ...prev, id: `TP-${Math.floor(100 + Math.random() * 900)}` }));
    }
  }, [id, passes]);

  const validate = () => {
    let errs = {};
    if (!formData.studentName.trim()) errs.studentName = "Student Name is required";
    if (!formData.rollNo.trim()) errs.rollNo = "Roll Number is required";
    if (!formData.route.trim()) errs.route = "Bus Route is required";
    if (!formData.validUntil) errs.validUntil = "Expiration Date is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave(formData);
    navigate('/passes');
  };

  return (
    <div className="card" style={{ maxWidth: '500px', margin: '2rem auto' }}>
      <h2>{id ? 'Edit Pass Details' : 'Issue New Transport Pass'}</h2>
      <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
        <div className="form-group">
          <label>Student Name</label>
          <input
            type="text"
            value={formData.studentName}
            onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
          />
          {errors.studentName && <span className="error-text">{errors.studentName}</span>}
        </div>

        <div className="form-group">
          <label>Roll Number</label>
          <input
            type="text"
            value={formData.rollNo}
            onChange={(e) => setFormData({ ...formData, rollNo: e.target.value })}
          />
          {errors.rollNo && <span className="error-text">{errors.rollNo}</span>}
        </div>

        <div className="form-group">
          <label>Route</label>
          <input
            type="text"
            value={formData.route}
            onChange={(e) => setFormData({ ...formData, route: e.target.value })}
          />
          {errors.route && <span className="error-text">{errors.route}</span>}
        </div>

        <div className="form-group">
          <label>Pass Type</label>
          <select
            value={formData.passType}
            onChange={(e) => setFormData({ ...formData, passType: e.target.value })}
          >
            <option value="Monthly">Monthly</option>
            <option value="Semester">Semester</option>
            <option value="Annual">Annual</option>
          </select>
        </div>

        <div className="form-group">
          <label>Status</label>
          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
          >
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Expired">Expired</option>
          </select>
        </div>

        <div className="form-group">
          <label>Valid Until</label>
          <input
            type="date"
            value={formData.validUntil}
            onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
          />
          {errors.validUntil && <span className="error-text">{errors.validUntil}</span>}
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
          {id ? 'Update Pass' : 'Create Pass'}
        </button>
      </form>
    </div>
  );
}
