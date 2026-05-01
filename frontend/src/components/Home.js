import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      <h1>Welcome to Notes App</h1>
      <p>Choose an operation below:</p>
      <div className="button-container">
        <Link to="/add-note" className="button-link">
          Add a New Note
        </Link>
        <Link to="/view-notes" className="button-link">
          View All Notes
        </Link>
        <Link to="/view-note" className="button-link">
          View Note by Title
        </Link>
        <Link to="/search-notes" className="button-link">
          Search Notes by Title
        </Link>
        <Link to="/manage-note" className="button-link">
          Manage Notes
        </Link>
        <Link to="/reminders" className="button-link">
          View Today's Reminders
        </Link>
      </div>
    </div>
  );
}

export default Home;
