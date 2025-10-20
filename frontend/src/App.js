import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';

import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import JobFeed from './components/JobFeed';
import AddJob from './components/AddJob';
import ApplyJob from './components/ApplyJob';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // On load, check if token/user is in localStorage
    const access = localStorage.getItem('access_token');
    const storedUser = localStorage.getItem('user');
    if (access && storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <Router>
      <Navbar user={user} onLogout={handleLogout} />

      <Routes>
        <Route path="/" element={<JobFeed user={user} />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/add-job" element={<AddJob user={user} />} />
        <Route path="/apply/:jobId" element={<ApplyJob user={user} />} />
        {/* protect other routes as needed */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
