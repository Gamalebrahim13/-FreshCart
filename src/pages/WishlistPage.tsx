import { Container, Typography, Box, Grid, Button, Card, IconButton } from '@mui/material';
import { FavoriteBorder, ShoppingCart, Delete } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { removeFromWishlist } from '../features/wishlist/wishlistSlice';
import { addToCart } from '../features/cart/cartSlice';
import { toast } from 'react-toastify';
import { Helmet } from 'react-helmet-async';
import ProductCard from '../components/ProductCard';

const WishlistPage = () => {
  const dispatch = useAppDispatch();
  const { items } = useAppSelector(s => s.wishlist);

  if (items.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, textAlign: 'center' }}>
        <Helmet><title>Wishlist - FreshCart</title></Helmet>
        <FavoriteBorder sx={{ fontSize: 80, color: 'hsl(210,7%,46%)', mb: 2 }} />
        <Typography variant="h5" fontWeight={700} mb={1}>Your wishlist is empty</Typography>
        <Typography color="text.secondary" mb={3}>Save items you love for later.</Typography>
        <Button component={Link} to="/shop" variant="contained"
          sx={{ bgcolor: 'hsl(120,89%,34%)', '&:hover': { bgcolor: 'hsl(120,89%,28%)' }, textTransform: 'none', fontWeight: 600, borderRadius: 2 }}>
          Browse Products
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Helmet><title>{`Wishlist (${items.length}) - FreshCart`}</title></Helmet>
      <Typography variant="h4" fontWeight={700} mb={3}>My Wishlist ({items.length} items)</Typography>
      <Grid container spacing={3}>
        {items.map(product => (
          <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={product.id}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default WishlistPage;
