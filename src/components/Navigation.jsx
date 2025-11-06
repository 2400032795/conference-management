import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export default function Navigation() {
  const { user, toggleRole } = useUser();

  return (
    <nav style={{ padding: '1rem', backgroundColor: '#1a1a1a', display: 'flex', gap: '1rem', alignItems: 'center' }}>
      {user.role === 'admin' ? (
        <>
          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/submissions">Submissions</Link>
          <Link to="/admin/schedule">Schedule</Link>
        </>
      ) : (
        <>
          <Link to="/user/submit-paper">Submit Paper</Link>
          <Link to="/user/register">Register</Link>
          <Link to="/user/schedule">Schedule</Link>
        </>
      )}
      <button style={{ marginLeft: 'auto' }} onClick={toggleRole}>
        Switch Role
      </button>
    </nav>
  );
}
