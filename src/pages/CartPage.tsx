import { Container, Typography, Box, Grid, Button, IconButton, Card, Divider, TextField } from '@mui/material';
import { Add, Remove, Delete, ShoppingCart, ArrowBack } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { removeFromCart, updateQuantity, clearCart } from '../features/cart/cartSlice';
import { toast } from 'react-toastify';
import { Helmet } from 'react-helmet-async';

const CartPage = () => {
  const dispatch = useAppDispatch();
  const { items, totalPrice, totalItems } = useAppSelector(s => s.cart);

  if (items.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, textAlign: 'center' }}>
        <Helmet><title>Cart - FreshCart</title></Helmet>
        <ShoppingCart sx={{ fontSize: 80, color: 'hsl(210,7%,46%)', mb: 2 }} />
        <Typography variant="h5" fontWeight={700} mb={1}>Your cart is empty</Typography>
        <Typography color="text.secondary" mb={3}>Add some products to get started.</Typography>
        <Button component={Link} to="/shop" variant="contained"
          sx={{ bgcolor: 'hsl(120,89%,34%)', '&:hover': { bgcolor: 'hsl(120,89%,28%)' }, textTransform: 'none', fontWeight: 600, borderRadius: 2 }}>
          Continue Shopping
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Helmet><title>{`Cart (${totalItems}) - FreshCart`}</title></Helmet>
      <Button component={Link} to="/shop" startIcon={<ArrowBack />} sx={{ mb: 3, textTransform: 'none', color: 'hsl(207,29%,17%)' }}>
        Continue Shopping
      </Button>
      <Typography variant="h4" fontWeight={700} mb={3}>Shopping Cart ({totalItems} items)</Typography>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 8 }}>
          {items.map(item => (
            <Card key={item.product.id} sx={{ mb: 2, p: 2, display: 'flex', gap: 2, alignItems: 'center', borderRadius: 2, border: '1px solid', borderColor: 'divider', boxShadow: 'none', flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
              <Box component={Link} to={`/product/${item.product.id}`}
                sx={{ width: 100, height: 100, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Box component="img" src={item.product.image} alt={item.product.title} sx={{ maxWidth: '100%', maxHeight: 80, objectFit: 'contain' }} />
              </Box>
              <Box flex={1} minWidth={0}>
                <Typography component={Link} to={`/product/${item.product.id}`} variant="body1" fontWeight={600}
                  sx={{ textDecoration: 'none', color: 'inherit', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {item.product.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" textTransform="capitalize">{item.product.category}</Typography>
                <Typography variant="subtitle1" fontWeight={700} mt={0.5}>${item.product.price.toFixed(2)}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
                <IconButton size="small" onClick={() => dispatch(updateQuantity({ id: item.product.id, quantity: item.quantity - 1 }))}><Remove fontSize="small" /></IconButton>
                <Typography sx={{ px: 1.5, minWidth: 30, textAlign: 'center' }}>{item.quantity}</Typography>
                <IconButton size="small" onClick={() => dispatch(updateQuantity({ id: item.product.id, quantity: item.quantity + 1 }))}><Add fontSize="small" /></IconButton>
              </Box>
              <Typography fontWeight={700} sx={{ minWidth: 80, textAlign: 'right' }}>${(item.product.price * item.quantity).toFixed(2)}</Typography>
              <IconButton onClick={() => { dispatch(removeFromCart(item.product.id)); toast.success('Removed from cart'); }}
                sx={{ color: 'hsl(0,84%,60%)' }}>
                <Delete />
              </IconButton>
            </Card>
          ))}
          <Button onClick={() => { dispatch(clearCart()); toast.success('Cart cleared'); }} color="error"
            sx={{ textTransform: 'none', mt: 1 }}>Clear Cart</Button>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ p: 3, borderRadius: 2, border: '1px solid', borderColor: 'divider', boxShadow: 'none', position: 'sticky', top: 100 }}>
            <Typography variant="h6" fontWeight={700} mb={2}>Order Summary</Typography>
            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography color="text.secondary">Subtotal ({totalItems} items)</Typography>
              <Typography fontWeight={600}>${totalPrice.toFixed(2)}</Typography>
            </Box>
            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography color="text.secondary">Shipping</Typography>
              <Typography fontWeight={600} sx={{ color: 'hsl(120,89%,34%)' }}>Free</Typography>
            </Box>
            <Box display="flex" justifyContent="space-between" mb={2}>
              <Typography color="text.secondary">Tax</Typography>
              <Typography fontWeight={600}>${(totalPrice * 0.08).toFixed(2)}</Typography>
            </Box>

            <TextField fullWidth size="small" placeholder="Enter coupon code" sx={{ mb: 2 }} />

            <Divider sx={{ mb: 2 }} />
            <Box display="flex" justifyContent="space-between" mb={3}>
              <Typography variant="h6" fontWeight={700}>Total</Typography>
              <Typography variant="h6" fontWeight={700}>${(totalPrice * 1.08).toFixed(2)}</Typography>
            </Box>
            <Button component={Link} to="/checkout" variant="contained" fullWidth size="large"
              sx={{ bgcolor: 'hsl(120,89%,34%)', '&:hover': { bgcolor: 'hsl(120,89%,28%)' }, textTransform: 'none', fontWeight: 600, borderRadius: 2, py: 1.5 }}>
              Proceed to Checkout
            </Button>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CartPage;
