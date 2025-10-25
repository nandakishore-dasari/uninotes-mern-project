import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const [myNotes, setMyNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [subject, setSubject] = useState('');
  const [error, setError] = useState('');

  const { user } = useAuth();

  // Function to fetch only the user's notes
  const fetchMyNotes = async () => {
    try {
      // We don't need to filter on the frontend
      // The backend will know who we are from our token!
      // But for this example, let's filter by subject "CS101" to match our Home.
      // A better backend would have a /api/notes/mynotes route.
      // For now, we'll fetch all and filter.
      const response = await api.get('/notes');
      setMyNotes(response.data.filter(note => note.author._id === user.id));
    } catch (err) {
      console.error("Failed to fetch notes:", err);
    }
  };

  useEffect(() => {
    fetchMyNotes();
  }, []);

  const handleCreateNote = async (e) => {
    e.preventDefault();
    if (!title || !subject) {
      setError('Title and Subject are required');
      return;
    }
    try {
      const newNote = { title, description, subject };
      const response = await api.post('/notes', newNote);
      setMyNotes([response.data, ...myNotes]); // Add new note to the top
      // Clear form
      setTitle('');
      setDescription('');
      setSubject('');
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create note');
    }
  };

  const handleDeleteNote = async (noteId) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await api.delete(`/notes/${noteId}`);
        setMyNotes(myNotes.filter(note => note._id !== noteId)); // Remove from UI
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete note');
      }
    }
  };

  return (
    <div>
      <h1>My Dashboard</h1>

      {/* Create Note Form */}
      <div className="form-container" style={{ margin: '0 0 2rem 0', maxWidth: 'none' }}>
        <h2>Create a New Note</h2>
        {error && <p style={{ color: 'var(--error)', marginBottom: '1rem' }}>{error}</p>}
        <form onSubmit={handleCreateNote}>
          <div className="form-group">
            <label>Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Subject (e.g., CS101)</label>
            <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              rows="4" 
              value={description} 
              onChange={(e) => setDescription(e.target.value)}
              style={{ width: '100%', padding: '0.75rem 1rem', background: 'var(--card-bg)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: '5px', fontSize: '1rem', fontFamily: 'inherit' }}
            ></textarea>
          </div>
          <button type="submit" className="btn">Add Note</button>
        </form>
      </div>

      {/* My Notes List */}
      <h2>My Notes</h2>
      <div className="notes-grid">
        {myNotes.length > 0 ? (
          myNotes.map(note => (
            <div key={note._id} className="note-card">
              <div>
                <h3>{note.title}</h3>
                <span className="subject">{note.subject}</span>
                <p>{note.description}</p>
              </div>
              <button onClick={() => handleDeleteNote(note._id)} className="btn btn-danger" style={{marginTop: '1rem'}}>Delete</button>
            </div>
          ))
        ) : (
          <p>You haven't created any notes yet.</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;