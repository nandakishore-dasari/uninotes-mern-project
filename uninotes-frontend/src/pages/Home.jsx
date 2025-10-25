import React, { useState, useEffect } from 'react';
import api from '../services/api';

const NoteCard = ({ note }) => (
  <div className="note-card">
    <div>
      <h3>{note.title}</h3>
      <span className="subject">{note.subject}</span>
      <p>{note.description}</p>
    </div>
    <small className="author">by {note.author ? note.author.username : 'Unknown'}</small>
  </div>
);

const Home = () => {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await api.get('/notes');
        setNotes(response.data);
      } catch (error) {
        console.error('Failed to fetch notes:', error);
      }
    };
    fetchNotes();
  }, []);

  return (
    <div>
      <h1>Public Notes</h1>
      <div className="notes-grid">
        {notes.length > 0 ? (
          notes.map(note => <NoteCard key={note._id} note={note} />)
        ) : (
          <p>No notes have been shared yet.</p>
        )}
      </div>
    </div>
  );
};

export default Home;