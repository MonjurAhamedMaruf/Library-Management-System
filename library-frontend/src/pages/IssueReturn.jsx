import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function IssueReturn() {
  const navigate = useNavigate();
  const [issues, setIssues] = useState([
    {
      _id: '1',
      issueId: 'ISS001',
      bookTitle: '1984',
      memberId: 'M101',
      memberName: 'Riya Sen',
      dueDate: '2026-07-17',
      fine: 90,
      status: 'Issued'
    }
  ]);
  const [newIssue, setNewIssue] = useState({ memberId: '', bookTitle: '', days: 7 });

  const userRole = localStorage.getItem('userRole') || 'user';

  useEffect(() => {
    const token = localStorage.getItem('token');

    // ⛔ Admin Guard Check
    if (!token) {
      navigate('/login');
    } else if (userRole !== 'admin') {
      alert('⛔ Access Denied! Admin permissions required.');
      navigate('/dashboard');
    } else {
      fetchIssues();
    }
  }, [navigate, userRole]);

  const fetchIssues = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/issues', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) setIssues(data);
      }
    } catch (err) {
      console.log('Using local issue state.');
    }
  };

  const handleIssueBook = async (e) => {
    e.preventDefault();
    const dueDateObj = new Date();
    dueDateObj.setDate(dueDateObj.getDate() + parseInt(newIssue.days || 7));

    const localIssueObj = {
      _id: Date.now().toString(),
      issueId: `ISS00${issues.length + 1}`,
      bookTitle: newIssue.bookTitle,
      memberName: `Member (${newIssue.memberId})`,
      memberId: newIssue.memberId,
      dueDate: dueDateObj.toISOString().split('T')[0],
      fine: 0,
      status: 'Issued'
    };

    setIssues((prev) => [...prev, localIssueObj]);
    alert('🎉 Book Issued Successfully!');
    setNewIssue({ memberId: '', bookTitle: '', days: 7 });
  };

  const handleReturnBook = (issue) => {
    const updated = issues.map((item) => {
      if (item._id === issue._id || item.issueId === issue.issueId) {
        return { ...item, status: 'Returned' };
      }
      return item;
    });
    setIssues(updated);
    alert(issue.fine > 0 ? `Book returned! Collected fine: ৳${issue.fine}` : 'Book returned on time!');
  };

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
            <Link to="/members" className="text-white-50 d-block p-3 text-decoration-none">👥 Members</Link>
            <Link to="/issue-return" className="text-white d-block p-3 text-decoration-none bg-secondary border-start border-primary border-4">🔄 Issue & Return</Link>
          </>
        )}
      </div>

      {/* Main Content */}
      <div style={{ marginLeft: '250px', padding: '40px', flexGrow: 1 }}>
        <h1 className="mb-4 fw-bold text-dark fs-2">Issue & Return Management</h1>

        <div className="card p-4 border-0 shadow-sm mb-5" style={{ maxWidth: '600px' }}>
          <h5 className="fw-bold mb-3">Issue New Book</h5>
          <form onSubmit={handleIssueBook}>
            <div className="mb-3">
              <label className="form-label fw-bold">Member ID</label>
              <input type="text" className="form-control" value={newIssue.memberId} onChange={(e) => setNewIssue({ ...newIssue, memberId: e.target.value })} required />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">Book Title</label>
              <input type="text" className="form-control" value={newIssue.bookTitle} onChange={(e) => setNewIssue({ ...newIssue, bookTitle: e.target.value })} required />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">Duration (Days)</label>
              <input type="number" className="form-control" value={newIssue.days} onChange={(e) => setNewIssue({ ...newIssue, days: e.target.value })} required />
            </div>
            <button type="submit" className="btn btn-primary fw-bold">Issue Book</button>
          </form>
        </div>

        <div className="card p-4 border-0 shadow-sm">
          <h5 className="fw-bold mb-3">Issued Books & Fines</h5>
          <table className="table table-hover align-middle">
            <thead className="table-primary">
              <tr>
                <th>Issue ID</th>
                <th>Member</th>
                <th>Book Title</th>
                <th>Due Date</th>
                <th>Fine Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {issues.map((item, index) => (
                <tr key={item._id || index}>
                  <td className="fw-bold">{item.issueId || `ISS00${index + 1}`}</td>
                  <td>{item.memberName || `Member (${item.memberId})`}</td>
                  <td>{item.bookTitle}</td>
                  <td>{item.dueDate}</td>
                  <td>
                    {item.fine > 0 && item.status === 'Issued' ? (
                      <span className="badge bg-danger">৳{item.fine} Fine</span>
                    ) : (
                      <span className="badge bg-success">No Fine</span>
                    )}
                  </td>
                  <td>
                    {item.status === 'Issued' ? (
                      <button className="btn btn-sm btn-outline-warning text-dark fw-bold" onClick={() => handleReturnBook(item)}>
                        Return Book
                      </button>
                    ) : (
                      <span className="badge bg-secondary">Returned</span>
                    )}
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