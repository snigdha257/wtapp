const express = require('express');
const router = express.Router();
const Note = require('../models/Note');

// Create a new note
router.post('/add', async (req, res) => {
  try {
    const { title, content, reminderDate } = req.body;
    console.log('Received data:', { title, content, reminderDate }); // Debug log
    
    const noteData = {
      title,
      content
    };

    if (reminderDate) {
      noteData.reminderDate = new Date(reminderDate);
    }
    
    console.log('Creating note with data:', noteData); // Debug log
    const newNote = new Note(noteData);
    const savedNote = await newNote.save();
    console.log('Saved note:', savedNote); // Debug log
    
    res.status(201).json(savedNote);
  } catch (err) {
    console.error('Error adding note:', err); // Debug log
    res.status(500).json({ error: 'Failed to add note' });
  }
});

// Get all notes
router.get('/all', async (req, res) => {
  try {
    const notes = await Note.find();
    res.status(200).json(notes);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch notes' });
  }
});

// Get reminders for today
router.get('/reminders', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    console.log('Fetching reminders between:', today, 'and', tomorrow); // Debug log

    const reminders = await Note.find({
      reminderDate: {
        $exists: true,
        $ne: null,
        $gte: today,
        $lt: tomorrow
      }
    });

    console.log('Found reminders:', reminders); // Debug log
    res.status(200).json(reminders);
  } catch (err) {
    console.error('Error fetching reminders:', err); // Debug log
    res.status(500).json({ error: 'Failed to fetch reminders' });
  }
});

// Get a note by title (query param)
router.get('/view', async (req, res) => {
  try {
    const { title } = req.query;
    if (!title) {
      return res.status(200).send(`
        <h2 style="font-family: sans-serif;">❌ No title provided!</h2>
        <p style="font-family: sans-serif;">Please provide a query like <code>?title=Sample Title</code> in the URL.</p>
      `);
    }

    const note = await Note.findOne({
      title: { $regex: `^${title}$`, $options: 'i' }
    });
    if (!note) {
      return res.status(404).send(`
        <h2 style="font-family: sans-serif;">😕 Note not found</h2>
        <p style="font-family: sans-serif;">No note exists with the title "<strong>${title}</strong>".</p>
      `);
    }

    res.status(200).json(note);
  } catch (err) {
    res.status(500).send(`<h2>🚨 Server Error</h2><p>${err.message}</p>`);
  }
});

// Delete a note by title (query param)
router.delete('/delete', async (req, res) => {
  try {
    const { title } = req.query;
    if (!title) return res.status(400).json({ error: 'Title query is required' });

    const deletedNote = await Note.findOneAndDelete({
      title: { $regex: `^${title}$`, $options: 'i' }
    });
    if (!deletedNote) return res.status(404).json({ error: 'Note not found' });
    res.status(200).json({ message: 'Note deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete note' });
  }
});

// Update a note by title (query param)
router.put('/edit', async (req, res) => {
  try {
    const { title } = req.query;
    const { content, reminderDate } = req.body;

    if (!title) return res.status(400).json({ error: 'Title query is required' });

    const updateData = { content };
    if (reminderDate) {
      updateData.reminderDate = new Date(reminderDate);
    }

    const updatedNote = await Note.findOneAndUpdate(
      { title: { $regex: `^${title}$`, $options: 'i' } },
      updateData,
      { new: true }
    );
    if (!updatedNote) return res.status(404).json({ error: 'Note not found' });
    res.status(200).json(updatedNote);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update note' });
  }
});

// Search notes by title substring (query param)
router.get('/search', async (req, res) => {
  try {
    const { title } = req.query;
    if (!title) return res.status(400).json({ error: 'Title query is required' });

    const notes = await Note.find({
      title: { $regex: title, $options: 'i' }
    });

    res.status(200).json(notes);
  } catch (err) {
    res.status(500).json({ error: 'Failed to search notes' });
  }
});

module.exports = router;
