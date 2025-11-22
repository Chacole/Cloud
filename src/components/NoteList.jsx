import React, { useState, useEffect } from 'react';
import { Auth } from 'aws-amplify';
import NoteDetail from './NoteDetail';
import { Grid, Typography, CircularProgress, Alert, Box } from '@mui/material';

export default function NoteList({ user }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotes = async () => {
    try {
      const session = await Auth.currentSession();
      const token = session.getIdToken().getJwtToken();

      const response = await fetch('https://epinz5w4j2.execute-api.us-east-1.amazonaws.com/staging/notes', {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.ok) {
        const data = await response.json();
        setNotes(data.sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
      }
    } catch (err) {
      console.error('Lỗi lấy notes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
    const interval = setInterval(fetchNotes, 10000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <Box sx={{ textAlign: 'center', my: 10 }}><CircularProgress /></Box>;

  return (
    <Box sx={{ mt: 5 }}>
      <Typography variant="h5" gutterBottom>Danh sách ghi chú ({notes.length})</Typography>
      {notes.length === 0 && <Alert severity="info">Chưa có ghi chú nào. Upload ảnh để bắt đầu!</Alert>}
      <Grid container spacing={3}>
        {notes.map(note => (
          <Grid item xs={12} key={note.id}>
            <NoteDetail note={note} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}