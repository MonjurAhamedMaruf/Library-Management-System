import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: 'student'
        })
      });

      const data = await response.json();

      if (response.ok) {
        alert("Registration Successful! Please Login.");
        navigate('/login');
      } else {
        alert(data.message || "Registration Failed!");
      }
    } catch (err) {
      alert("Server error! Make sure backend is running.");
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100" style={{ backgroundColor: '#e0e5ec' }}>
      <div 
        className="p-4 text-center" 
        style={{
          backgroundColor: '#e0e5ec',
          borderRadius: '20px',
          width: '100%',
          maxWidth: '420px',
          boxShadow: '8px 8px 16px #a3b1c6, -8px -8px 16px #ffffff'
        }}
      >
        <h3 className="mb-4 text-secondary fw-bold">Member Registration</h3>
        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <input 
              type="text" 
              name="name"
              className="form-control" 
              placeholder="Full Name" 
              value={formData.name}
              onChange={handleChange}
              style={{
                backgroundColor: '#e0e5ec', border: 'none', borderRadius: '10px',
                boxShadow: 'inset 5px 5px 10px #a3b1c6, inset -5px -5px 10px #ffffff', padding: '12px'
              }}
              required 
            />
          </div>
          <div className="mb-3">
            <input 
              type="email" 
              name="email"
              className="form-control" 
              placeholder="Email / ID" 
              value={formData.email}
              onChange={handleChange}
              style={{
                backgroundColor: '#e0e5ec', border: 'none', borderRadius: '10px',
                boxShadow: 'inset 5px 5px 10px #a3b1c6, inset -5px -5px 10px #ffffff', padding: '12px'
              }}
              required 
            />
          </div>
          <div className="mb-3">
            <input 
              type="password" 
              name="password"
              className="form-control" 
              placeholder="Password" 
              value={formData.password}
              onChange={handleChange}
              style={{
                backgroundColor: '#e0e5ec', border: 'none', borderRadius: '10px',
                boxShadow: 'inset 5px 5px 10px #a3b1c6, inset -5px -5px 10px #ffffff', padding: '12px'
              }}
              required 
            />
          </div>
          <div className="mb-4">
            <input 
              type="password" 
              name="confirmPassword"
              className="form-control" 
              placeholder="Confirm Password" 
              value={formData.confirmPassword}
              onChange={handleChange}
              style={{
                backgroundColor: '#e0e5ec', border: 'none', borderRadius: '10px',
                boxShadow: 'inset 5px 5px 10px #a3b1c6, inset -5px -5px 10px #ffffff', padding: '12px'
              }}
              required 
            />
          </div>
          <button 
            type="submit" 
            className="btn btn-primary w-100 fw-bold py-2"
            style={{ borderRadius: '10px', boxShadow: '5px 5px 10px #a3b1c6, -5px -5px 10px #ffffff' }}
          >
            Register
          </button>
          <div className="mt-3">
            <span className="small text-muted">Already have an account? </span>
            <Link to="/login" className="small fw-bold text-primary">Login Here</Link>
          </div>
        </form>
      </div>
    </div>
  );
}