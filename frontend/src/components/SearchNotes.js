import React, { useState } from 'react';
import axios from 'axios';
import './SearchNotes.css';

function SearchNotes() {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState('');

  const searchNotes = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/notes/search?title=${title}`);
      setNotes(res.data);
      setError('');
    } catch (err) {
      setNotes([]);
      setError('Failed to search notes');
    }
  };

  return (
    <div className="search-notes-container">
      <h2>Search Notes by Title</h2>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter note title keyword"
      />
      <button onClick={searchNotes}>Search</button>
      {notes.length > 0 ? (
        notes.map((note) => (
          <div className="note-card" key={note._id}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
          </div>
        ))
      ) : (
        error && <p className="error-text">{error}</p>
      )}
    </div>
  );
}

export default SearchNotes;
