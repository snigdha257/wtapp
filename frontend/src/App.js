import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import AddNote from './components/AddNote';
import ViewNotes from './components/ViewNotes';
import ManageNote from './components/ManageNote';
import ViewNoteByTitle from './components/ViewNoteByTitle';  // Component for viewing by title
import SearchNotes from './components/SearchNotes';  // Component for searching notes
import Reminders from './components/Reminders';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-note" element={<AddNote />} />
        <Route path="/view-notes" element={<ViewNotes />} />
        <Route path="/view-note" element={<ViewNoteByTitle />} />
        <Route path="/search-notes" element={<SearchNotes />} />
        <Route path="/manage-note" element={<ManageNote />} />
        <Route path="/reminders" element={<Reminders />} />
      </Routes>
    </div>
  );
}

export default App;
