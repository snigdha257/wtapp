import React, { useState } from 'react';
import axios from 'axios';
import './ViewNoteByTitle.css';

function ViewNoteByTitle() {
  const [title, setTitle] = useState('');
  const [note, setNote] = useState(null);
  const [error, setError] = useState('');

  const fetchNote = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/notes/view?title=${title}`);
      setNote(res.data);
      setError('');
    } catch (err) {
      setNote(null);
      if (err.response) setError(err.response.data);
      else setError('Server error');
    }
  };

  return (
    <div className="view-note-container">
      <h2>View Note by Title</h2>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter exact note title"
      />
      <button onClick={fetchNote}>Fetch Note</button>
      {note && (
        <div className="note-card">
          <h3>{note.title}</h3>
          <p>{note.content}</p>
        </div>
      )}
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}

export default ViewNoteByTitle;
