import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function AddBook() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: '', author: '', category: '', isbn: '', copies: 1 });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('userRole');

    if (!token) {
      navigate('/login');
    } else if (userRole !== 'admin') {
      alert('⛔ Access Denied! Admin permissions required.');
      navigate('/dashboard');
    }
  }, [navigate]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    alert('🎉 Book Added Successfully!');
    navigate('/book-list');
  };

  return (
    <div style={{ backgroundColor: '#f5f7fa', minHeight: '100vh', display: 'flex' }}>
      <div style={{ width: '250px', height: '100vh', position: 'fixed', backgroundColor: '#2b3035', paddingTop: '20px' }}>
        <h3 className="text-white text-center mt-4 mb-5 fs-5">Library System</h3>
        <Link to="/dashboard" className="text-white-50 d-block p-3 text-decoration-none">📊 Dashboard</Link>
        <Link to="/global-search" className="text-white-50 d-block p-3 text-decoration-none">🌐 World Search</Link>
        <Link to="/book-list" className="text-white-50 d-block p-3 text-decoration-none">📋 Book List</Link>
        <Link to="/add-book" className="text-white d-block p-3 text-decoration-none bg-secondary border-start border-primary border-4">➕ Add Book</Link>
        <Link to="/members" className="text-white-50 d-block p-3 text-decoration-none">👥 Members</Link>
        <Link to="/issue-return" className="text-white-50 d-block p-3 text-decoration-none">🔄 Issue & Return</Link>
      </div>

      <div style={{ marginLeft: '250px', padding: '40px', flexGrow: 1 }}>
        <h1 className="mb-4 fw-bold text-dark fs-2">Add New Book</h1>
        <div className="card border-0 shadow-sm p-4" style={{ maxWidth: '600px' }}>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-bold">Book Title</label>
              <input type="text" className="form-control" name="title" value={formData.title} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">Author Name</label>
              <input type="text" className="form-control" name="author" value={formData.author} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">Category</label>
              <input type="text" className="form-control" name="category" value={formData.category} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">ISBN / Book ID</label>
              <input type="text" className="form-control" name="isbn" value={formData.isbn} onChange={handleChange} required />
            </div>
            <div className="mb-4">
              <label className="form-label fw-bold">Copies Available</label>
              <input type="number" className="form-control" name="copies" value={formData.copies} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn btn-primary w-100 fw-bold">Add Book</button>
          </form>
        </div>
      </div>
    </div>
  );
}