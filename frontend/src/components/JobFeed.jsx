import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

const JobFeed = ({ user }) => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const token = localStorage.getItem('access_token');
        if (token) {
          API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }
        const res = await API.get('jobs/');
        setJobs(res.data);
      } catch (err) {
        console.error(err);
        setError('Could not fetch jobs');
      }
    };

    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem('access_token');
        if (token) {
          API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }
        const res = await API.get('applicants/');
        setApplications(res.data);
      } catch (err) {
        console.error(err);
        // Don't set error for applications, as it's optional
      }
    };

    fetchJobs();
    if (user) fetchApplications();
  }, [user]);

  const containerStyle = {
    padding: '2rem',
    backgroundColor: '#f4f4f4',
    minHeight: '80vh',
  };

  const titleStyle = {
    textAlign: 'center',
    marginBottom: '2rem',
    color: '#333',
  };

  const jobCardStyle = {
    backgroundColor: 'white',
    padding: '1.5rem',
    marginBottom: '1rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    border: '1px solid #e0e0e0',
  };

  const jobTitleStyle = {
    margin: '0 0 0.5rem 0',
    color: '#333',
  };

  const jobDescriptionStyle = {
    margin: '0 0 1rem 0',
    color: '#666',
    lineHeight: '1.5',
  };

  const jobUserStyle = {
    margin: '0 0 1rem 0',
    color: '#999',
    fontSize: '0.9rem',
  };

  const applyButtonStyle = {
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  };

  const errorStyle = {
    color: '#e74c3c',
    textAlign: 'center',
    marginBottom: '1rem',
  };

  const handleApply = (jobId) => {
    navigate(`/apply/${jobId}`);
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Job Feed</h2>
      {error && <div style={errorStyle}>{error}</div>}
      {jobs.map(job => (
        <div key={job.id} style={jobCardStyle}>
          <h3 style={jobTitleStyle}>{job.Job_Title}</h3>
          <p style={jobDescriptionStyle}>{job.Job_Description}</p>
          <p style={jobUserStyle}><strong>Posted by:</strong> {job.user?.username}</p>
          {user && user.User_Type === 'Seeker' && (
            applications.some(app => app.job === job.id) ? (
              <span style={{ color: '#28a745', fontWeight: 'bold' }}>Applied</span>
            ) : (
              <button
                style={applyButtonStyle}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#218838'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#28a745'}
                onClick={() => handleApply(job.id)}
              >
                Apply
              </button>
            )
          )}
        </div>
      ))}
    </div>
  );
};

export default JobFeed;
