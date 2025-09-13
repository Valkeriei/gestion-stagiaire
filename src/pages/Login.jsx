import { useState } from 'react';
import { Box, Paper, TextField, Typography, Button, InputAdornment, Alert } from '@mui/material';
import api from '../services/api';
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/login', { username, password });
      localStorage.setItem('token', data.token);
      navigate('/', { replace: true });
    } catch (err) {
      setError('Identifiants incorrects ou serveur indisponible.');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #030a15ff 0%, #0f3678ff 50%, #5b8882ff 100%)',
        px: { xs: 2, sm: 3, md: 50 }, // Responsive padding
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: { xs: 3, sm: 4, md: 5 }, // Responsive padding
          width: { xs: '100%', sm: 400, md: 450 }, // Responsive width
          maxWidth: 500, // Max width for very large screens
          borderRadius: 4,
          backdropFilter: 'blur(6px)',
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          animation: 'fadeIn 0.5s ease-out',
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            gutterBottom: true,
            textAlign: 'center',
            mb: 3,
            fontSize: { xs: '1.5rem', sm: '2rem', md: '2.125rem' }, // Responsive font size
            color: 'white',
          }}
        >
          Connexion
        </Typography>
        
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}
        
        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            label="Nom utilisateur"
            fullWidth
            required
            margin="normal"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon />
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                borderRadius: 2,
              },
            }}
          />
          
          <TextField
            label="Mot de passe"
            type="password"
            fullWidth
            required
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon />
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                borderRadius: 2,
              },
            }}
          />
          
          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            sx={{
              mt: 3,
              mb: 2,
              borderRadius: 3,
              py: { xs: 1.5, sm: 2 }, // Responsive padding
              fontSize: { xs: '1rem', sm: '1.1rem' }, // Responsive font size
              background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
              '&:hover': {
                background: 'linear-gradient(45deg, #1976D2 30%, #1BA3D3 90%)',
              },
            }}
          >
            Se connecter
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}