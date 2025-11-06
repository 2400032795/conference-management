import React, { useState } from 'react';

export default function SubmitPaperPage() {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Submit Paper</h1>
      {submitted ? (
        <p style={{ color: 'lightgreen' }}>Paper submitted successfully!</p>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
          <input type="text" placeholder="Paper Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
          <input type="file" onChange={(e) => setFile(e.target.files[0])} required />
          <button type="submit">Submit</button>
        </form>
      )}
    </div>
  );
}
