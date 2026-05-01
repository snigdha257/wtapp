import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">📝 Notes App</div>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/add-note">Add Note</Link>
        <Link to="/view-notes">View Notes</Link>
        <Link to="/view-note">View Note by Title</Link>
        <Link to="/search-notes">Search Notes</Link>
        <Link to="/manage-note">Manage Notes</Link>
        <Link to="/reminders">Reminders</Link>
      </div>
    </nav>
  );
}

export default Navbar;
