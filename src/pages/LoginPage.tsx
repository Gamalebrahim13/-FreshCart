import { useState } from 'react';
import { Container, Typography, Box, TextField, Button, Card, Divider, Link as MuiLink, Alert, CircularProgress } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { loginUser, clearError } from '../features/auth/authSlice';
import { Helmet } from 'react-helmet-async';

const LoginPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAppSelector(s => s.auth);
  const [username, setUsername] = useState('mor_2314');
  const [password, setPassword] = useState('83r5^_');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(loginUser({ username, password }));
    if (loginUser.fulfilled.match(result)) {
      navigate('/');
    }
  };

  return (
    <Box sx={{ minHeight: '80vh', display: 'flex', alignItems: 'center', bgcolor: 'hsl(150,7%,95%)' }}>
      <Helmet><title>Sign In - FreshCart</title></Helmet>
      <Container maxWidth="xs">
        <Card sx={{ p: 4, borderRadius: 3, boxShadow: '0 10px 40px rgba(0,0,0,0.08)' }}>
          <Box textAlign="center" mb={3}>
            <Typography variant="h4" fontWeight={800} sx={{ color: 'hsl(120,89%,34%)' }}>🛒 FreshCart</Typography>
            <Typography color="text.secondary" mt={1}>Sign in to your account</Typography>
          </Box>

          {error && <Alert severity="error" onClose={() => dispatch(clearError())} sx={{ mb: 2 }}>{error}</Alert>}

          <Box component="form" onSubmit={handleSubmit}>
            <TextField fullWidth label="Username" value={username} onChange={e => setUsername(e.target.value)}
              sx={{ mb: 2 }} required />
            <TextField fullWidth label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)}
              sx={{ mb: 3 }} required />
            <Button type="submit" variant="contained" fullWidth size="large" disabled={loading}
              sx={{ bgcolor: 'hsl(120,89%,34%)', '&:hover': { bgcolor: 'hsl(120,89%,28%)' }, textTransform: 'none', fontWeight: 600, py: 1.5, borderRadius: 2 }}>
              {loading ? <CircularProgress size={24} sx={{ color: 'white' }} /> : 'Sign In'}
            </Button>
          </Box>

          <Box sx={{ mt: 2, p: 2, bgcolor: 'hsl(150,7%,95%)', borderRadius: 1 }}>
            <Typography variant="caption" color="text.secondary">
              Demo: username: <strong>mor_2314</strong> / password: <strong>83r5^_</strong>
            </Typography>
          </Box>

          <Divider sx={{ my: 2 }} />
          <Typography variant="body2" textAlign="center">
            Don't have an account?{' '}
            <MuiLink component={Link} to="/register" sx={{ color: 'hsl(120,89%,34%)', fontWeight: 600 }}>Sign Up</MuiLink>
          </Typography>
        </Card>
      </Container>
    </Box>
  );
};

export default LoginPage;
