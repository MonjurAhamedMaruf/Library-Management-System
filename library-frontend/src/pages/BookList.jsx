import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function BookList() {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  
  const userRole = localStorage.getItem('userRole') || 'user';
  const userName = localStorage.getItem('userName') || 'User';

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) navigate('/login');
    else fetchBooks();
  }, [navigate]);

  const fetchBooks = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/books');
      if (res.ok) {
        const data = await res.json();
        setBooks(data);
      }
    } catch (err) {
      // ডামি ডাটা
      setBooks([
        { _id: '1', isbn: 'B001', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', copies: 5 },
        { _id: '2', isbn: 'B002', title: 'To Kill a Mockingbird', author: 'Harper Lee', copies: 3 },
        { _id: '3', isbn: 'B003', title: '1984', author: 'George Orwell', copies: 8 }
      ]);
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const filteredBooks = books.filter(b => 
    b.title?.toLowerCase().includes(search.toLowerCase()) || 
    b.author?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ backgroundColor: '#f5f7fa', minHeight: '100vh', display: 'flex' }}>
      {/* Dynamic Sidebar based on Role */}
      <div style={{ width: '250px', height: '100vh', position: 'fixed', backgroundColor: '#2b3035', paddingTop: '20px' }}>
        <h3 className="text-white text-center mt-4 mb-5 fs-5">Library System</h3>
        <Link to="/dashboard" className="text-white-50 d-block p-3 text-decoration-none">📊 Dashboard</Link>
        <Link to="/global-search" className="text-white-50 d-block p-3 text-decoration-none">🌐 World Search</Link>
        <Link to="/book-list" className="text-white d-block p-3 text-decoration-none bg-secondary border-start border-primary border-4">📋 Book List</Link>

        {/* 👑 ONLY ADMIN CAN SEE THESE */}
        {userRole === 'admin' && (
          <>
            <Link to="/add-book" className="text-white-50 d-block p-3 text-decoration-none">➕ Add Book</Link>
            <Link to="/members" className="text-white-50 d-block p-3 text-decoration-none">👥 Members</Link>
            <Link to="/issue-return" className="text-white-50 d-block p-3 text-decoration-none">🔄 Issue & Return</Link>
          </>
        )}
      </div>

      <div style={{ marginLeft: '250px', padding: '40px', flexGrow: 1 }}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="fw-bold text-dark fs-2">Book Inventory</h1>
          <div>
            <span className="me-3 fw-bold">👤 Welcome, {userName} ({userRole.toUpperCase()})</span>
            <button onClick={logout} className="btn btn-outline-danger btn-sm">Logout</button>
          </div>
        </div>

        <div className="card p-4 border-0 shadow-sm">
          <div className="mb-4" style={{ maxWidth: '400px' }}>
            <input
              type="text"
              className="form-control"
              placeholder="Search by Title, Author, or ISBN..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <table className="table table-hover align-middle">
            <thead className="table-primary">
              <tr>
                <th>Book ID</th>
                <th>Title</th>
                <th>Author</th>
                <th className="text-center">Available Copies</th>
                {userRole === 'admin' && <th className="text-center">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredBooks.map((book) => (
                <tr key={book._id}>
                  <td className="fw-bold">{book.isbn || 'N/A'}</td>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td className="text-center">
                    <span className="badge bg-success">{book.copies}</span>
                  </td>
                  {/* 👑 ONLY ADMIN CAN SEE EDIT / DELETE */}
                  {userRole === 'admin' && (
                    <td className="text-center">
                      <button className="btn btn-sm btn-outline-primary me-2">Edit</button>
                      <button className="btn btn-sm btn-outline-danger">Delete</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}