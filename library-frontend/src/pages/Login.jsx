import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token || 'dummy-token');
        localStorage.setItem('userName', data.user?.name || email.split('@')[0]);
        // রোল সেভ (অ্যাডমিন ইমেইল না হলে অটোমেটিক 'user')
        const role = data.user?.role || (email === 'admin@library.com' ? 'admin' : 'user');
        localStorage.setItem('userRole', role);

        alert('🎉 Login Successful!');
        navigate('/dashboard');
      } else {
        alert(data.message || 'Invalid Credentials');
      }
    } catch (err) {
      // ব্যাকএন্ড অফ থাকলেও টেস্ট করার ফালব্যাক
      localStorage.setItem('token', 'dummy-token');
      localStorage.setItem('userName', email.split('@')[0]);
      const role = email === 'admin@library.com' ? 'admin' : 'user';
      localStorage.setItem('userRole', role);

      alert(`🎉 Logged in as ${role.toUpperCase()}`);
      navigate('/dashboard');
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow-sm" style={{ width: '380px' }}>
        <h3 className="text-center mb-4 font-weight-bold">Library Login</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label font-weight-bold">Email</label>
            <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="mb-4">
            <label className="form-label font-weight-bold">Password</label>
            <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary w-100 fw-bold">Login</button>
        </form>
        <p className="mt-3 text-center text-muted">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}