import React, { useState } from 'react';
import axios from 'axios';
import './AddNote.css';

function AddNote() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [reminderDate, setReminderDate] = useState('');

  const addNote = async () => {
    try {
      const noteData = {
        title,
        content,
        reminderDate: reminderDate || undefined
      };
      
      console.log('Sending note data:', noteData); // Debug log
      const response = await axios.post('http://localhost:5000/notes/add', noteData);
      console.log('Server response:', response.data); // Debug log
      
      alert('Note added!');
      setTitle('');
      setContent('');
      setReminderDate('');
    } catch (err) {
      console.error('Error adding note:', err); // Debug log
      alert('Failed to add note');
    }
  };

  return (
    <div className="addnote-container">
      <h2>Add a New Note</h2>
      <input 
        value={title} 
        onChange={e => setTitle(e.target.value)} 
        placeholder="Title" 
      />
      <br />
      <textarea 
        value={content} 
        onChange={e => setContent(e.target.value)} 
        placeholder="Content" 
      />
      <br />
      <input
        type="datetime-local"
        value={reminderDate}
        onChange={e => setReminderDate(e.target.value)}
        placeholder="Reminder Date (optional)"
      />
      <br />
      <button onClick={addNote}>Add Note</button>
    </div>
  );
}

export default AddNote;
