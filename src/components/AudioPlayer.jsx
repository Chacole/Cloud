import React, { useState, useEffect } from 'react';
import { Storage } from 'aws-amplify';
import { Box, CircularProgress, Button } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';

export default function AudioPlayer({ audioKey, userId }) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Storage.get(audioKey, {
      level: 'protected',
      identityId: userId // Rất quan trọng khi dùng protected
    })
      .then(setUrl)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [audioKey, userId]);

  if (loading) return <CircularProgress />;

  return (
    <Box sx={{ textAlign: 'center', mt: 2 }}>
      <audio controls style={{ width: '100%', height: 50 }}>
        <source src={url} type="audio/mpeg" />
        Trình duyệt không hỗ trợ phát audio.
      </audio>
      <br />
      <Button startIcon={<PlayArrowIcon />} variant="outlined" sx={{ mt: 1 }}>
        Nhấn Play để nghe
      </Button>
    </Box>
  );
}