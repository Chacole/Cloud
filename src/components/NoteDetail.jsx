import React from 'react';
import AudioPlayer from './AudioPlayer';
import { Paper, Typography, Box, Chip, Divider, Grid } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

export default function NoteDetail({ note }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('vi-VN');
  };

  return (
    <Paper elevation={8} sx={{ p: 4, borderRadius: 3, backgroundColor: '#fafafa' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <AccessTimeIcon fontSize="small" />
          {formatDate(note.createdAt)}
        </Typography>
        <Chip
          label={note.status === 'COMPLETED' ? 'Hoàn tất' : 'Đang xử lý...'}
          color={note.status === 'COMPLETED' ? 'success' : 'warning'}
          size="small"
        />
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Typography variant="h6" gutterBottom color="primary">
            Văn bản gốc (Tiếng Anh)
          </Typography>
          <Typography whiteSpace="pre-wrap" sx={{ bgcolor: 'white', p: 2, borderRadius: 2, minHeight: 150 }}>
            {note.originalText || 'Đang trích xuất văn bản...'}
          </Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="h6" gutterBottom color="secondary">
            Bản dịch (Tiếng Việt)
          </Typography>
          <Typography whiteSpace="pre-wrap" sx={{ bgcolor: 'white', p: 2, borderRadius: 2, minHeight: 150 }}>
            {note.translatedText || 'Đang dịch...'}
          </Typography>
        </Grid>
      </Grid>

      {note.audioKey && (
        <>
          <Divider sx={{ my: 3 }} />
          <Typography variant="h6" gutterBottom>
            Nghe như sách nói
          </Typography>
          <AudioPlayer audioKey={note.audioKey} userId={note.userId} />
        </>
      )}
    </Paper>
  );
}