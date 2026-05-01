import React, { useEffect, useState } from 'react';

function NotesList() {
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentNote, setCurrentNote] = useState({ title: '', content: '' });

  const getNotes = async () => {
    const res = await fetch('http://localhost:5000/notes/all');
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    getNotes();
  }, []);

  const deleteNote = async (title) => {
    await fetch(`http://localhost:5000/notes/delete/${title}`, { method: 'DELETE' });
    getNotes();
  };

  const updateNote = async () => {
    await fetch(`http://localhost:5000/notes/edit/${currentNote.title}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: currentNote.content })
    });
    setCurrentNote({ title: '', content: '' });
    getNotes();
  };

  const searchNotes = async () => {
    if (searchQuery.trim() === '') {
      getNotes();
    } else {
      const res = await fetch(`http://localhost:5000/notes/search?title=${searchQuery}`);
      const data = await res.json();
      setNotes(data);
    }
  };

  return (
    <div>
      <h2>All Notes</h2>

      <input
        type="text"
        placeholder="Search by Title"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <button onClick={searchNotes}>Search</button>
      <button onClick={getNotes}>Show All</button>

      {notes.map((note) => (
        <div key={note.title} style={{ border: '1px solid gray', margin: '10px', padding: '10px' }}>
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <button onClick={() => deleteNote(note.title)}>Delete</button>
          <button onClick={() => setCurrentNote(note)}>Edit</button>
        </div>
      ))}

      {currentNote.title && (
        <div>
          <h3>Edit Note: {currentNote.title}</h3>
          <textarea
            value={currentNote.content}
            onChange={(e) => setCurrentNote({ ...currentNote, content: e.target.value })}
          ></textarea>
          <br />
          <button onClick={updateNote}>Update Note</button>
        </div>
      )}
    </div>
  );
}

export default NotesList;
