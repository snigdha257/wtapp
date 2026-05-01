import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Reminders.css';

function Reminders() {
  const [reminders, setReminders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReminders();
  }, []);

  const fetchReminders = async () => {
    try {
      console.log('Fetching reminders...'); // Debug log
      const res = await axios.get('http://localhost:5000/notes/reminders');
      console.log('Reminders response:', res.data); // Debug log
      setReminders(res.data);
      setError('');
    } catch (err) {
      console.error('Failed to fetch reminders:', err);
      setError('Failed to load reminders');
    }
  };

  return (
    <div className="reminders-container">
      <h2>Today's Reminders</h2>
      {error && <p className="error-message">{error}</p>}
      {reminders.length === 0 ? (
        <p>No reminders for today</p>
      ) : (
        reminders.map(reminder => (
          <div key={reminder._id} className="reminder-card">
            <h3>{reminder.title}</h3>
            <p>{reminder.content}</p>
            <p className="reminder-time">
              Reminder: {new Date(reminder.reminderDate).toLocaleString()}
            </p>
          </div>
        ))
      )}
      <button onClick={fetchReminders} className="refresh-button">
        Refresh Reminders
      </button>
    </div>
  );
}

export default Reminders; 