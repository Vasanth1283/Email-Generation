import { useState } from 'react';
import axios from 'axios';
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  MenuItem
} from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import './App.css';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('Professional');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  // 🔹 Generate Email
  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    setGeneratedReply('');
    setCopied(false);

    try {
      const response = await axios.post(
        'http://127.0.0.1:8080/api/email/generate',
        {
          emailContent: emailContent,
          tone: tone
        }
      );

      setGeneratedReply(response.data);
    } catch (err) {
      console.error(err);
      setError('❌ Failed to connect to backend!');
    }

    setLoading(false);
  };

  // 🔹 Copy Function
  const handleCopy = () => {
    navigator.clipboard.writeText(generatedReply);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" gutterBottom>
        📩 Email Reply Generator
      </Typography>

      {/* Email Input */}
      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          multiline
          rows={6}
          label="Original Email Content"
          value={emailContent}
          onChange={(e) => setEmailContent(e.target.value)}
        />
      </Box>

      {/* Tone Selection */}
      <Box sx={{ mb: 3 }}>
        <TextField
          select
          fullWidth
          label="Tone"
          value={tone}
          onChange={(e) => setTone(e.target.value)}
        >
          <MenuItem value="Professional">Professional</MenuItem>
          <MenuItem value="Friendly">Friendly</MenuItem>
          <MenuItem value="Casual">Casual</MenuItem>
        </TextField>
      </Box>

      {/* Generate Button */}
      <Button
        variant="contained"
        onClick={handleGenerate}
        disabled={loading}
      >
        {loading ? 'Generating...' : 'Generate Reply'}
      </Button>

      {/* Error */}
      {error && (
        <Typography color="error" sx={{ mt: 2 }}>
          {error}
        </Typography>
      )}

      {/* ✨ Generated Reply Card */}
      {generatedReply && (
        <Box
          sx={{
            mt: 4,
            position: 'relative',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: 3
          }}
        >
          {/* Reply Content */}
          <Box
            sx={{
              p: 3,
              background: '#f5f5f5',
              minHeight: '120px'
            }}
          >
            <Typography>{generatedReply}</Typography>
          </Box>

          {/* 📋 Floating Copy Button */}
          <Button
            onClick={handleCopy}
            sx={{
              position: 'absolute',
              top: 10,
              right: 10,
              minWidth: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: '#ffffff',
              boxShadow: 2,
              '&:hover': {
                backgroundColor: '#e0e0e0'
              }
            }}
          >
            <ContentCopyIcon />
          </Button>

          {/* ✅ Copied Toast */}
          {copied && (
            <Typography
              sx={{
                position: 'absolute',
                bottom: 10,
                right: 10,
                background: '#4caf50',
                color: '#fff',
                px: 2,
                py: 0.5,
                borderRadius: '6px',
                fontSize: '12px'
              }}
            >
              Copied!
            </Typography>
          )}
        </Box>
      )}
    </Container>
  );
}

export default App;