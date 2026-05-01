import React, { useState, useEffect } from 'react';
import './ViewNotes.css';
import axios from 'axios';

function ViewNotes() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await axios.get('http://localhost:5000/notes/all');
      setNotes(res.data);
    } catch (err) {
      console.error('Failed to fetch notes', err);
      alert('Failed to load notes!');
    }
  };

  return (
    <div className="viewnotes-container">
      <h2>All Notes</h2>
      {notes.length === 0 ? (
        <p>No notes available</p>
      ) : (
        notes.map(note => (
          <div key={note._id} className="note-card">
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            {note.reminderDate && (
              <p className="reminder-date">
                Reminder: {new Date(note.reminderDate).toLocaleString()}
              </p>
            )}
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default ViewNotes;
