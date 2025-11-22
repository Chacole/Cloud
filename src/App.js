import React from 'react';
import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';
import UploadNote from './components/UploadNote';
import NoteList from './components/NoteList';
import { AppBar, Toolbar, Typography, Container, CssBaseline, Box } from '@mui/material';
import BookIcon from '@mui/icons-material/Book';

function App() {
  return (
    <Authenticator loginMechanisms={['email']} signUpAttributes={['email']}>
      {({ signOut, user }) => (
        <>
          <CssBaseline />
          <AppBar position="static" sx={{ mb: 4, background: 'linear-gradient(45deg, #1976d2, #42a5f5)' }}>
            <Toolbar>
              <BookIcon sx={{ mr: 2, fontSize: 40 }} />
              <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
                Smart Note AI – Ghi chú thông minh đa ngôn ngữ
              </Typography>
              <Typography variant="subtitle1" sx={{ mr: 3 }}>
                Xin chào, {user?.attributes?.email || user?.username}
              </Typography>
              <button
                onClick={signOut}
                style={{
                  padding: '10px 24px',
                  background: 'white',
                  color: '#1976d2',
                  border: 'none',
                  borderRadius: 8,
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
                }}
              >
                Đăng xuất
              </button>
            </Toolbar>
          </AppBar>

          <Container maxWidth="lg">
            <UploadNote user={user} />
            <NoteList user={user} />
          </Container>
        </>
      )}
    </Authenticator>
  );
}

export default App;