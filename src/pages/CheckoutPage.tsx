import { useState } from 'react';
import { Container, Typography, Box, Grid, TextField, Button, Card, Divider, Stepper, Step, StepLabel, Radio, RadioGroup, FormControlLabel } from '@mui/material';
import { CreditCard, LocalShipping, CheckCircle } from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import { clearCart } from '../features/cart/cartSlice';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Helmet } from 'react-helmet-async';

const steps = ['Shipping', 'Payment', 'Confirmation'];

const CheckoutPage = () => {
  const { items, totalPrice } = useAppSelector(s => s.cart);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const handlePlaceOrder = () => {
    setActiveStep(2);
    dispatch(clearCart());
    toast.success('Order placed successfully!');
  };

  if (items.length === 0 && activeStep < 2) {
    navigate('/cart');
    return null;
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Helmet><title>Checkout - FreshCart</title></Helmet>
      <Typography variant="h4" fontWeight={700} mb={3}>Checkout</Typography>

      <Stepper activeStep={activeStep} sx={{ mb: 4, '& .MuiStepIcon-root.Mui-active': { color: 'hsl(120,89%,34%)' }, '& .MuiStepIcon-root.Mui-completed': { color: 'hsl(120,89%,34%)' } }}>
        {steps.map(label => <Step key={label}><StepLabel>{label}</StepLabel></Step>)}
      </Stepper>

      {activeStep === 0 && (
        <Card sx={{ p: 3, borderRadius: 2, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
          <Typography variant="h6" fontWeight={600} mb={2}><LocalShipping sx={{ mr: 1, verticalAlign: 'middle' }} />Shipping Details</Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}><TextField fullWidth label="First Name" defaultValue="John" /></Grid>
            <Grid size={{ xs: 12, sm: 6 }}><TextField fullWidth label="Last Name" defaultValue="Doe" /></Grid>
            <Grid size={{ xs: 12 }}><TextField fullWidth label="Address" defaultValue="123 Main Street" /></Grid>
            <Grid size={{ xs: 12, sm: 6 }}><TextField fullWidth label="City" defaultValue="New York" /></Grid>
            <Grid size={{ xs: 12, sm: 6 }}><TextField fullWidth label="Zip Code" defaultValue="10001" /></Grid>
            <Grid size={{ xs: 12 }}><TextField fullWidth label="Phone" defaultValue="+1 234 567 890" /></Grid>
          </Grid>
          <Button variant="contained" onClick={() => setActiveStep(1)} sx={{ mt: 3, bgcolor: 'hsl(120,89%,34%)', '&:hover': { bgcolor: 'hsl(120,89%,28%)' }, textTransform: 'none', fontWeight: 600, borderRadius: 2 }}>
            Continue to Payment
          </Button>
        </Card>
      )}

      {activeStep === 1 && (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Card sx={{ p: 3, borderRadius: 2, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
              <Typography variant="h6" fontWeight={600} mb={2}><CreditCard sx={{ mr: 1, verticalAlign: 'middle' }} />Payment Method</Typography>
              <RadioGroup value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
                <FormControlLabel value="card" control={<Radio sx={{ '&.Mui-checked': { color: 'hsl(120,89%,34%)' } }} />} label="Credit/Debit Card" />
                <FormControlLabel value="paypal" control={<Radio sx={{ '&.Mui-checked': { color: 'hsl(120,89%,34%)' } }} />} label="PayPal" />
                <FormControlLabel value="cod" control={<Radio sx={{ '&.Mui-checked': { color: 'hsl(120,89%,34%)' } }} />} label="Cash on Delivery" />
              </RadioGroup>
              {paymentMethod === 'card' && (
                <Box mt={2}>
                  <TextField fullWidth label="Card Number" placeholder="1234 5678 9012 3456" sx={{ mb: 2 }} />
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 6 }}><TextField fullWidth label="Expiry" placeholder="MM/YY" /></Grid>
                    <Grid size={{ xs: 6 }}><TextField fullWidth label="CVV" placeholder="123" /></Grid>
                  </Grid>
                </Box>
              )}
              <Box display="flex" gap={2} mt={3}>
                <Button onClick={() => setActiveStep(0)} sx={{ textTransform: 'none' }}>Back</Button>
                <Button variant="contained" onClick={handlePlaceOrder}
                  sx={{ bgcolor: 'hsl(120,89%,34%)', '&:hover': { bgcolor: 'hsl(120,89%,28%)' }, textTransform: 'none', fontWeight: 600, borderRadius: 2 }}>
                  Place Order
                </Button>
              </Box>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Card sx={{ p: 3, borderRadius: 2, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
              <Typography variant="h6" fontWeight={600} mb={2}>Order Summary</Typography>
              {items.map(i => (
                <Box key={i.product.id} display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" sx={{ maxWidth: '70%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {i.product.title} × {i.quantity}
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>${(i.product.price * i.quantity).toFixed(2)}</Typography>
                </Box>
              ))}
              <Divider sx={{ my: 2 }} />
              <Box display="flex" justifyContent="space-between">
                <Typography fontWeight={700}>Total</Typography>
                <Typography fontWeight={700}>${(totalPrice * 1.08).toFixed(2)}</Typography>
              </Box>
            </Card>
          </Grid>
        </Grid>
      )}

      {activeStep === 2 && (
        <Box textAlign="center" py={6}>
          <CheckCircle sx={{ fontSize: 80, color: 'hsl(120,89%,34%)', mb: 2 }} />
          <Typography variant="h4" fontWeight={700} mb={1}>Order Confirmed!</Typography>
          <Typography color="text.secondary" mb={1}>Order #FC{Math.floor(Math.random() * 100000)}</Typography>
          <Typography color="text.secondary" mb={3}>Thank you for your purchase. You will receive an email confirmation shortly.</Typography>
          <Button variant="contained" onClick={() => navigate('/shop')}
            sx={{ bgcolor: 'hsl(120,89%,34%)', '&:hover': { bgcolor: 'hsl(120,89%,28%)' }, textTransform: 'none', fontWeight: 600, borderRadius: 2 }}>
            Continue Shopping
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default CheckoutPage;
