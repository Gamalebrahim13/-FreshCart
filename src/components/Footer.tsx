import { Box, Container, Typography, Grid, IconButton, Link as MuiLink } from '@mui/material';
import { Facebook, Twitter, Instagram, YouTube } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const Footer = () => (
  <Box component="footer" sx={{ bgcolor: 'hsl(207,29%,13%)', color: 'white', pt: 6, pb: 3, mt: 8 }}>
    <Container maxWidth="lg">
      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Typography variant="h5" fontWeight={800} sx={{ color: 'hsl(120,89%,40%)', mb: 2 }}>
            🛒 FreshCart
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', maxWidth: 300 }}>
            Your one-stop online grocery store. Fresh products delivered to your doorstep.
          </Typography>
          <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
            <IconButton size="small" sx={{ color: 'rgba(255,255,255,0.7)', '&:hover': { color: 'white' } }}><Facebook /></IconButton>
            <IconButton size="small" sx={{ color: 'rgba(255,255,255,0.7)', '&:hover': { color: 'white' } }}><Twitter /></IconButton>
            <IconButton size="small" sx={{ color: 'rgba(255,255,255,0.7)', '&:hover': { color: 'white' } }}><Instagram /></IconButton>
            <IconButton size="small" sx={{ color: 'rgba(255,255,255,0.7)', '&:hover': { color: 'white' } }}><YouTube /></IconButton>
          </Box>
        </Grid>
        <Grid size={{ xs: 6, md: 2 }}>
          <Typography fontWeight={600} mb={2}>Quick Links</Typography>
          {[{ label: 'Home', to: '/' }, { label: 'Shop', to: '/shop' }, { label: 'Cart', to: '/cart' }, { label: 'Wishlist', to: '/wishlist' }].map(l => (
            <MuiLink component={Link} to={l.to} key={l.to} display="block" mb={1}
              sx={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', '&:hover': { color: 'white' }, fontSize: 14 }}>
              {l.label}
            </MuiLink>
          ))}
        </Grid>
        <Grid size={{ xs: 6, md: 2 }}>
          <Typography fontWeight={600} mb={2}>Categories</Typography>
          {['Electronics', 'Jewelery', "Men's Clothing", "Women's Clothing"].map(c => (
            <MuiLink component={Link} to={`/shop?category=${c.toLowerCase()}`} key={c} display="block" mb={1}
              sx={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', '&:hover': { color: 'white' }, fontSize: 14 }}>
              {c}
            </MuiLink>
          ))}
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Typography fontWeight={600} mb={2}>Contact</Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>📧 support@freshcart.com</Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>📞 +1 234 567 890</Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>📍 123 Fresh Street, NY 10001</Typography>
        </Grid>
      </Grid>
      <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', mt: 4, pt: 3, textAlign: 'center' }}>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)' }}>
          © {new Date().getFullYear()} FreshCart. All rights reserved.
        </Typography>
      </Box>
    </Container>
  </Box>
);

export default Footer;
