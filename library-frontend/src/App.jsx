import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import MemberList from './pages/MemberList';
import BookList from './pages/BookList';
import AddBook from './pages/AddBook';
import IssueReturn from './pages/IssueReturn';
import GlobalBookSearch from './pages/GlobalBookSearch'; // 👈 ১. নতুন পেজ Import করা হয়েছে

// Protected Route Component (লগইন ছাড়া ঢুকতে দেবে না)
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes (লগইন করা থাকলে তবেই এক্সেস মিলবে) */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/members" 
          element={
            <ProtectedRoute>
              <MemberList />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/book-list" 
          element={
            <ProtectedRoute>
              <BookList />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/add-book" 
          element={
            <ProtectedRoute>
              <AddBook />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/issue-return" 
          element={
            <ProtectedRoute>
              <IssueReturn />
            </ProtectedRoute>
          } 
        />
        {/* 👈 ২. নতুন Global Search Route যুক্ত করা হয়েছে */}
        <Route 
          path="/global-search" 
          element={
            <ProtectedRoute>
              <GlobalBookSearch />
            </ProtectedRoute>
          } 
        />

        {/* Default Route */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}