import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const navStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  };

  const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    margin: '0 1rem',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    transition: 'background-color 0.3s',
  };

  const linkHoverStyle = {
    ...linkStyle,
    backgroundColor: 'rgba(255,255,255,0.1)',
  };

  const buttonStyle = {
    backgroundColor: '#ff4757',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  };

  const buttonHoverStyle = {
    ...buttonStyle,
    backgroundColor: '#ff3742',
  };

  return (
    <nav style={navStyle}>
      <div>
        <Link to="/" style={linkStyle} onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.1)'} onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}>Home</Link>
        {user && user.User_Type === 'Recruiter' && (
          <Link to="/add-job" style={linkStyle} onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.1)'} onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}>Add Job</Link>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        { user ? (
          <>
            <span style={{ margin: '0 1rem' }}>Hi, {user.username}</span>
            <button style={buttonStyle} onMouseEnter={(e) => e.target.style.backgroundColor = '#ff3742'} onMouseLeave={(e) => e.target.style.backgroundColor = '#ff4757'} onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={linkStyle} onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.1)'} onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}>Login</Link>
            <Link to="/register" style={linkStyle} onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.1)'} onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}>Register</Link>
          </>
        ) }
      </div>
    </nav>
  );
};

export default Navbar;
