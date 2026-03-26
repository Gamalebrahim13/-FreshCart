import { Container, Typography, Box, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const NotFound = () => (
  <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
    <Helmet><title>404 - Page Not Found - FreshCart</title></Helmet>
    <Typography variant="h1" fontWeight={900} sx={{ color: 'hsl(120,89%,34%)', fontSize: { xs: '6rem', md: '8rem' } }}>404</Typography>
    <Typography variant="h5" fontWeight={700} mb={1}>Page Not Found</Typography>
    <Typography color="text.secondary" mb={3}>The page you're looking for doesn't exist or has been moved.</Typography>
    <Button component={Link} to="/" variant="contained"
      sx={{ bgcolor: 'hsl(120,89%,34%)', '&:hover': { bgcolor: 'hsl(120,89%,28%)' }, textTransform: 'none', fontWeight: 600, borderRadius: 2 }}>
      Back to Home
    </Button>
  </Container>
);

export default NotFound;
