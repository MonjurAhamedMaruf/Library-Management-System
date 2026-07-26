import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function MemberList() {
  const navigate = useNavigate();
  const [members, setMembers] = useState([
    { _id: '1', memberId: 'M101', name: 'Riya Sen', email: 'riya.s@example.com', contact: '0171234567', booksIssued: 2 },
    { _id: '2', memberId: 'M102', name: 'Ahmed Khan', email: 'ahmed.k@example.com', contact: '0189876543', booksIssued: 0 },
    { _id: '3', memberId: 'M103', name: 'Niloy Das', email: 'niloy.d@example.com', contact: '0192345678', booksIssued: 1 },
    { _id: '4', memberId: 'M104', name: 'Fatema Begum', email: 'fatema.b@example.com', contact: '0165432109', booksIssued: 3 }
  ]);
  const [search, setSearch] = useState('');

  const userRole = localStorage.getItem('userRole') || 'user';
  const userName = localStorage.getItem('userName') || 'Admin';

  useEffect(() => {
    const token = localStorage.getItem('token');

    // ⛔ Admin Guard Check
    if (!token) {
      navigate('/login');
    } else if (userRole !== 'admin') {
      alert('⛔ Access Denied! Admin permissions required.');
      navigate('/dashboard');
    } else {
      fetchMembers();
    }
  }, [navigate, userRole]);

  const fetchMembers = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/users');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setMembers(data);
        }
      }
    } catch (err) {
      console.log('Backend connection error. Using local members list.');
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const filteredMembers = members.filter(
    (m) =>
      m.name?.toLowerCase().includes(search.toLowerCase()) ||
      m.memberId?.toLowerCase().includes(search.toLowerCase()) ||
      m.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ backgroundColor: '#f5f7fa', minHeight: '100vh', display: 'flex' }}>
      {/* Sidebar */}
      <div style={{ width: '250px', height: '100vh', position: 'fixed', backgroundColor: '#2b3035', paddingTop: '20px' }}>
        <h3 className="text-white text-center mt-4 mb-5 fs-5">Library System</h3>
        <Link to="/dashboard" className="text-white-50 d-block p-3 text-decoration-none">📊 Dashboard</Link>
        <Link to="/global-search" className="text-white-50 d-block p-3 text-decoration-none">🌐 World Search</Link>
        <Link to="/book-list" className="text-white-50 d-block p-3 text-decoration-none">📋 Book List</Link>

        {userRole === 'admin' && (
          <>
            <Link to="/add-book" className="text-white-50 d-block p-3 text-decoration-none">➕ Add Book</Link>
            <Link to="/members" className="text-white d-block p-3 text-decoration-none bg-secondary border-start border-primary border-4">👥 Members</Link>
            <Link to="/issue-return" className="text-white-50 d-block p-3 text-decoration-none">🔄 Issue & Return</Link>
          </>
        )}
      </div>

      {/* Main Content */}
      <div style={{ marginLeft: '250px', padding: '40px', flexGrow: 1 }}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="fw-bold text-dark fs-2">Registered Members</h1>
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
              placeholder="Search by Name, ID, or Email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <table className="table table-hover align-middle">
            <thead className="table-primary">
              <tr>
                <th>Member ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Contact</th>
                <th className="text-center">Books Issued</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map((member) => (
                <tr key={member._id}>
                  <td className="fw-bold">{member.memberId || 'M100'}</td>
                  <td>{member.name}</td>
                  <td>{member.email}</td>
                  <td>{member.contact || member.phone || '01700000000'}</td>
                  <td className="text-center">
                    <span className={`badge ${member.booksIssued > 0 ? 'bg-warning text-dark' : 'bg-success'}`}>
                      {member.booksIssued || 0}
                    </span>
                  </td>
                  <td className="text-center">
                    <button className="btn btn-sm btn-outline-primary me-2">Edit</button>
                    <button className="btn btn-sm btn-outline-danger">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}