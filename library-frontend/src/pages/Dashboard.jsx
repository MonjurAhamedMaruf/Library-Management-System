import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  const userRole = localStorage.getItem('userRole') || 'user';
  const userName = localStorage.getItem('userName') || 'User';

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) navigate('/login');
  }, [navigate]);

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  // Admin Data (Overall System Stats)
  const adminStats = {
    totalBooks: '5,200',
    totalMembers: '850',
    booksIssued: '120',
    pendingFines: '8,000 ৳'
  };

  const adminRecentIssued = [
    { title: 'The Alchemist', member: 'Riya Sen', dueDate: 'Overdue', status: 'overdue' },
    { title: 'The Secret Garden', member: 'Ahmed Khan', dueDate: 'In Time', status: 'intime' },
    { title: 'A Brief History of Time', member: 'Niloy Das', dueDate: 'In Time', status: 'intime' }
  ];

  // User Data (Personal Issued Books)
  const myIssuedBooks = [
    { title: 'Clean Code', issueDate: '2026-07-20', dueDate: '2026-07-27', status: 'Active' },
    { title: 'JavaScript Essentials', issueDate: '2026-07-15', dueDate: '2026-07-22', status: 'Overdue' }
  ];

  return (
    <div style={{ backgroundColor: '#f5f7fa', minHeight: '100vh', display: 'flex' }}>
      {/* Sidebar Navigation */}
      <div style={{ width: '250px', height: '100vh', position: 'fixed', backgroundColor: '#2b3035', paddingTop: '20px' }}>
        <h3 className="text-white text-center mt-4 mb-5 fs-5">Library System</h3>
        <Link to="/dashboard" className="text-white d-block p-3 text-decoration-none bg-secondary border-start border-primary border-4">📊 Dashboard</Link>
        <Link to="/global-search" className="text-white-50 d-block p-3 text-decoration-none">🌐 World Search</Link>
        <Link to="/book-list" className="text-white-50 d-block p-3 text-decoration-none">📋 Book List</Link>

        {/* 👑 ONLY ADMIN CAN SEE THESE */}
        {userRole === 'admin' && (
          <>
            <Link to="/add-book" className="text-white-50 d-block p-3 text-decoration-none">➕ Add Book</Link>
            <Link to="/members" className="text-white-50 d-block p-3 text-decoration-none">👥 Members</Link>
            <Link to="/issue-return" className="text-white-50 d-block p-3 text-decoration-none">🔄 Issue & Return</Link>
          </>
        )}
      </div>

      {/* Main Content Area */}
      <div style={{ marginLeft: '250px', padding: '40px', flexGrow: 1 }}>
        {/* Top Navbar */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="fw-bold text-dark fs-2">Dashboard</h1>
          <div>
            <span className="me-3 fw-bold">👤 Welcome, {userName} ({userRole.toUpperCase()})</span>
            <button onClick={logout} className="btn btn-outline-danger btn-sm">Logout</button>
          </div>
        </div>

        {/* 👑 ADMIN DASHBOARD VIEW */}
        {userRole === 'admin' ? (
          <>
            {/* Top Stat Cards */}
            <div className="row g-4 mb-5">
              <div className="col-md-3">
                <div className="card border-0 shadow-sm p-3 border-start border-primary border-4">
                  <span className="text-muted fw-bold">Total Books</span>
                  <h2 className="fw-bold mt-2">{adminStats.totalBooks}</h2>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card border-0 shadow-sm p-3 border-start border-success border-4">
                  <span className="text-muted fw-bold">Total Members</span>
                  <h2 className="fw-bold mt-2">{adminStats.totalMembers}</h2>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card border-0 shadow-sm p-3 border-start border-warning border-4">
                  <span className="text-muted fw-bold">Books Issued</span>
                  <h2 className="fw-bold mt-2">{adminStats.booksIssued}</h2>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card border-0 shadow-sm p-3 border-start border-danger border-4">
                  <span className="text-muted fw-bold">Pending Fines</span>
                  <h2 className="fw-bold mt-2">{adminStats.pendingFines}</h2>
                </div>
              </div>
            </div>

            {/* Admin Recent Issued Table */}
            <div className="row g-4">
              <div className="col-md-6">
                <div className="card p-4 border-0 shadow-sm">
                  <h5 className="fw-bold mb-3">Book Categories Distribution</h5>
                  <div className="mb-3">
                    <div className="d-flex justify-content-between"><span>Computer Science</span><span>45%</span></div>
                    <div className="progress mt-1" style={{ height: '8px' }}><div className="progress-bar bg-primary" style={{ width: '45%' }}></div></div>
                  </div>
                  <div className="mb-3">
                    <div className="d-flex justify-content-between"><span>Fiction</span><span>30%</span></div>
                    <div className="progress mt-1" style={{ height: '8px' }}><div className="progress-bar bg-success" style={{ width: '30%' }}></div></div>
                  </div>
                  <div className="mb-3">
                    <div className="d-flex justify-content-between"><span>Physics</span><span>15%</span></div>
                    <div className="progress mt-1" style={{ height: '8px' }}><div className="progress-bar bg-warning" style={{ width: '15%' }}></div></div>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card p-4 border-0 shadow-sm">
                  <h5 className="fw-bold mb-3">Recent Issued Books (All Members)</h5>
                  <table className="table align-middle">
                    <thead>
                      <tr><th>Title</th><th>Member</th><th>Due Date</th></tr>
                    </thead>
                    <tbody>
                      {adminRecentIssued.map((item, idx) => (
                        <tr key={idx}>
                          <td>{item.title}</td>
                          <td>{item.member}</td>
                          <td>
                            <span className={`badge ${item.status === 'overdue' ? 'bg-danger' : 'bg-success'}`}>
                              {item.dueDate}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>
        ) : (
          /* 👤 GENERAL USER DASHBOARD VIEW */
          <div className="row g-4">
            <div className="col-md-8">
              <div className="card p-4 border-0 shadow-sm">
                <h5 className="fw-bold mb-3">📖 My Issued Books</h5>
                <table className="table align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Book Title</th>
                      <th>Issue Date</th>
                      <th>Due Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myIssuedBooks.map((book, idx) => (
                      <tr key={idx}>
                        <td className="fw-bold">{book.title}</td>
                        <td>{book.issueDate}</td>
                        <td>{book.dueDate}</td>
                        <td>
                          <span className={`badge ${book.status === 'Overdue' ? 'bg-danger' : 'bg-primary'}`}>
                            {book.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-4 border-0 shadow-sm bg-white">
                <h5 className="fw-bold mb-3">🔔 Notice & Fine Status</h5>
                <div className="p-3 bg-light rounded mb-3 border-start border-warning border-4">
                  <p className="mb-1 text-muted small">Current Fine Balance</p>
                  <h3 className="fw-bold text-danger mb-0">৳ 50</h3>
                </div>
                <p className="text-muted small">
                  Please return overdue books on time to avoid further fine accumulation.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}