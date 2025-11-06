import React, { useState } from 'react';

export default function UserRegistrationPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [registered, setRegistered] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setRegistered(true);
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Conference Registration</h1>
      {registered ? (
        <p style={{ color: 'lightgreen' }}>Successfully registered!</p>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
          <input type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input type="email" placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <button type="submit">Register</button>
        </form>
      )}
    </div>
  );
}
