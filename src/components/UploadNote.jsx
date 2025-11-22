import React, { useState } from 'react';
import { Storage } from 'aws-amplify';
import { Paper, Button, CircularProgress, Alert, Typography, Box } from '@mui/material';
import CameraAltIcon from '@mui/icons-material/CameraAlt';

export default function UploadNote({ user }) {
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setMessage('Đang upload ảnh lên S3...');

    try {
      const fileName = `${user.attributes.sub}/${Date.now()}_${file.name}`;
      await Storage.put(fileName, file, {
        level: 'protected',
        contentType: file.type,
      });
      setMessage('Upload thành công! Hệ thống đang xử lý OCR → Dịch → Tạo Audio (10-30 giây)...');
    } catch (err) {
      setMessage('Lỗi upload: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <Paper elevation={10} sx={{ p: 6, textAlign: 'center', borderRadius: 4, background: 'linear-gradient(135deg, #f5f7fa, #c3cfe2)', mb: 6 }}>
      <Typography variant="h4" gutterBottom fontWeight="bold" color="#1976d2">
        Chụp hoặc tải lên trang sách/tài liệu
      </Typography>
      <Box sx={{ mt: 4 }}>
        <input
          accept="image/*"
          style={{ display: 'none' }}
          id="upload-photo"
          type="file"
          capture="environment"
          onChange={handleUpload}
        />
        <label htmlFor="upload-photo">
          <Button
            variant="contained"
            size="large"
            component="span"
            disabled={uploading}
            startIcon={uploading ? <CircularProgress size={30} /> : <CameraAltIcon sx={{ fontSize: 40 }} />}
            sx={{ px: 8, py: 3, fontSize: '1.4rem', borderRadius: 50, boxShadow: '0 8px 20px rgba(0,0,0,0.3)' }}
          >
            {uploading ? 'Đang xử lý...' : 'Chụp / Tải ảnh'}
          </Button>
        </label>
      </Box>
      {message && (
        <Alert severity={message.includes('thành công') ? 'success' : 'error'} sx={{ mt: 4, fontSize: '1.2rem', py: 2 }}>
          {message}
        </Alert>
      )}
    </Paper>
  );
}