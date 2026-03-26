import { useEffect } from 'react';
import { Container, Typography, Box, Grid, Card, Avatar, Divider, Button } from '@mui/material';
import { Person, Email, Phone, LocationOn, ShoppingBag, Favorite } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { loadUser } from '../features/auth/authSlice';
import { Helmet } from 'react-helmet-async';

const ProfilePage = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(s => s.auth);
  const { totalItems } = useAppSelector(s => s.cart);
  const wishlistCount = useAppSelector(s => s.wishlist.items.length);

  useEffect(() => { if (!user) dispatch(loadUser()); }, [dispatch, user]);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Helmet><title>Profile - FreshCart</title></Helmet>
      <Typography variant="h4" fontWeight={700} mb={3}>My Profile</Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ p: 3, borderRadius: 2, border: '1px solid', borderColor: 'divider', boxShadow: 'none', textAlign: 'center' }}>
            <Avatar sx={{ width: 80, height: 80, mx: 'auto', bgcolor: 'hsl(120,89%,34%)', fontSize: 32 }}>
              {user?.name?.firstname?.[0]?.toUpperCase() || 'U'}
            </Avatar>
            <Typography variant="h6" fontWeight={600} mt={2}>
              {user?.name ? `${user.name.firstname} ${user.name.lastname}` : 'User'}
            </Typography>
            <Typography variant="body2" color="text.secondary">@{user?.username || 'user'}</Typography>

            <Divider sx={{ my: 2 }} />
            <Box display="flex" justifyContent="space-around">
              <Box textAlign="center">
                <Typography variant="h6" fontWeight={700}>{totalItems}</Typography>
                <Typography variant="caption" color="text.secondary">Cart Items</Typography>
              </Box>
              <Box textAlign="center">
                <Typography variant="h6" fontWeight={700}>{wishlistCount}</Typography>
                <Typography variant="caption" color="text.secondary">Wishlist</Typography>
              </Box>
            </Box>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ p: 3, borderRadius: 2, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
            <Typography variant="h6" fontWeight={600} mb={2}>Account Details</Typography>
            {[
              { icon: <Person />, label: 'Name', value: user?.name ? `${user.name.firstname} ${user.name.lastname}` : '-' },
              { icon: <Email />, label: 'Email', value: user?.email || '-' },
              { icon: <Phone />, label: 'Phone', value: user?.phone || '-' },
              { icon: <LocationOn />, label: 'Address', value: user?.address ? `${user.address.street} ${user.address.number}, ${user.address.city} ${user.address.zipcode}` : '-' },
            ].map(item => (
              <Box key={item.label} display="flex" alignItems="center" gap={2} mb={2} p={1.5} sx={{ bgcolor: 'hsl(150,7%,95%)', borderRadius: 1.5 }}>
                <Box sx={{ color: 'hsl(120,89%,34%)' }}>{item.icon}</Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">{item.label}</Typography>
                  <Typography variant="body2" fontWeight={500}>{item.value}</Typography>
                </Box>
              </Box>
            ))}
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProfilePage;
