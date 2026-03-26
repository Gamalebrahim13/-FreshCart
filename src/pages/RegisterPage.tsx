import { useState } from 'react';
import { Container, Typography, Box, TextField, Button, Card, Divider, Link as MuiLink, Grid, CircularProgress, Alert } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { registerUser, clearError } from '../features/auth/authSlice';
import { Helmet } from 'react-helmet-async';

const RegisterPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAppSelector(s => s.auth);
  const [form, setForm] = useState({ firstname: '', lastname: '', email: '', username: '', password: '', phone: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(registerUser({
      email: form.email,
      username: form.username,
      password: form.password,
      name: { firstname: form.firstname, lastname: form.lastname },
      phone: form.phone,
      address: { city: 'New York', street: '123 Main St', number: 1, zipcode: '10001', geolocation: { lat: '40.7', long: '-73.9' } },
    }));
    if (registerUser.fulfilled.match(result)) navigate('/');
  };

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => setForm(f => ({ ...f, [field]: e.target.value }));

  return (
    <Box sx={{ minHeight: '80vh', display: 'flex', alignItems: 'center', py: 4, bgcolor: 'hsl(150,7%,95%)' }}>
      <Helmet><title>Sign Up - FreshCart</title></Helmet>
      <Container maxWidth="sm">
        <Card sx={{ p: 4, borderRadius: 3, boxShadow: '0 10px 40px rgba(0,0,0,0.08)' }}>
          <Box textAlign="center" mb={3}>
            <Typography variant="h4" fontWeight={800} sx={{ color: 'hsl(120,89%,34%)' }}>🛒 FreshCart</Typography>
            <Typography color="text.secondary" mt={1}>Create your account</Typography>
          </Box>
          {error && <Alert severity="error" onClose={() => dispatch(clearError())} sx={{ mb: 2 }}>{error}</Alert>}
          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}><TextField fullWidth label="First Name" required value={form.firstname} onChange={update('firstname')} /></Grid>
              <Grid size={{ xs: 12, sm: 6 }}><TextField fullWidth label="Last Name" required value={form.lastname} onChange={update('lastname')} /></Grid>
              <Grid size={{ xs: 12 }}><TextField fullWidth label="Email" type="email" required value={form.email} onChange={update('email')} /></Grid>
              <Grid size={{ xs: 12 }}><TextField fullWidth label="Username" required value={form.username} onChange={update('username')} /></Grid>
              <Grid size={{ xs: 12 }}><TextField fullWidth label="Password" type="password" required value={form.password} onChange={update('password')} /></Grid>
              <Grid size={{ xs: 12 }}><TextField fullWidth label="Phone" value={form.phone} onChange={update('phone')} /></Grid>
            </Grid>
            <Button type="submit" variant="contained" fullWidth size="large" disabled={loading}
              sx={{ mt: 3, bgcolor: 'hsl(120,89%,34%)', '&:hover': { bgcolor: 'hsl(120,89%,28%)' }, textTransform: 'none', fontWeight: 600, py: 1.5, borderRadius: 2 }}>
              {loading ? <CircularProgress size={24} sx={{ color: 'white' }} /> : 'Create Account'}
            </Button>
          </Box>
          <Divider sx={{ my: 2 }} />
          <Typography variant="body2" textAlign="center">
            Already have an account?{' '}
            <MuiLink component={Link} to="/login" sx={{ color: 'hsl(120,89%,34%)', fontWeight: 600 }}>Sign In</MuiLink>
          </Typography>
        </Card>
      </Container>
    </Box>
  );
};

export default RegisterPage;
