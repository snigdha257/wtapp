import React, { useState } from 'react';
import axios from 'axios';
import './ManageNote.css';

function ManageNote() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [message, setMessage] = useState('');

  const updateNote = async () => {
    try {
      const res = await axios.put(`http://localhost:5000/notes/edit?title=${title}`, { content });
      setMessage(`Note updated: ${res.data.title}`);
    } catch (err) {
      setMessage('Failed to update note');
    }
  };

  const deleteNote = async () => {
    try {
      const res = await axios.delete(`http://localhost:5000/notes/delete?title=${title}`);
      setMessage(`Note deleted: ${res.data.title}`);
    } catch (err) {
      setMessage('Failed to delete note');
    }
  };

  return (
    <div className="managenote-container">
      <h2>Manage Note by Title</h2>
      <input 
        value={title} 
        onChange={e => setTitle(e.target.value)} 
        placeholder="Enter Note Title" 
      />
      <br />
      <textarea 
        value={content} 
        onChange={e => setContent(e.target.value)} 
        placeholder="Enter New Content for Update" 
      />
      <br />
      <button onClick={updateNote}>Update Note</button>
      <button onClick={deleteNote}>Delete Note</button>
      <p>{message}</p>
    </div>
  );
}

export default ManageNote;
