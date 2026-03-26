import { useEffect, useMemo } from 'react';
import { Container, Typography, Box, Grid, Button, Card, CardMedia, CardContent, Rating, Chip } from '@mui/material';
import { ArrowForward, LocalShipping, Headset, CreditCard, Replay } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchProducts, fetchCategories } from '../features/products/productsSlice';
import ProductCard from '../components/ProductCard';
import { ProductGridSkeleton } from '../components/Skeletons';
import { Helmet } from 'react-helmet-async';

const categoryImages: Record<string, string> = {
  electronics: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200&h=200&fit=crop',
  jewelery: 'https://images.unsplash.com/photo-1515562141589-67f0d569b34e?w=200&h=200&fit=crop',
  "men's clothing": 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=200&h=200&fit=crop',
  "women's clothing": 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop',
};

const features = [
  { icon: <LocalShipping sx={{ fontSize: 40, color: 'hsl(120,89%,34%)' }} />, title: 'Free Shipping', desc: 'On orders over $50' },
  { icon: <Headset sx={{ fontSize: 40, color: 'hsl(120,89%,34%)' }} />, title: '24/7 Support', desc: 'We\'re here to help' },
  { icon: <CreditCard sx={{ fontSize: 40, color: 'hsl(120,89%,34%)' }} />, title: 'Secure Payment', desc: '100% secure checkout' },
  { icon: <Replay sx={{ fontSize: 40, color: 'hsl(120,89%,34%)' }} />, title: 'Easy Returns', desc: '30-day return policy' },
];

const HomePage = () => {
  const dispatch = useAppDispatch();
  const { products, categories, loading } = useAppSelector(s => s.products);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const featuredProducts = useMemo(() => products.slice(0, 8), [products]);
  const popularProducts = useMemo(() => [...products].sort((a, b) => b.rating.rate - a.rating.rate).slice(0, 4), [products]);

  return (
    <>
      <Helmet>
        <title>FreshCart - Online Grocery Shopping</title>
        <meta name="description" content="Shop fresh groceries and top products online at FreshCart. Free shipping on orders over $50." />
      </Helmet>

      {/* Hero */}
      <Box sx={{
        background: 'linear-gradient(135deg, hsl(150,60%,90%) 0%, hsl(120,40%,85%) 100%)',
        py: { xs: 6, md: 10 }, overflow: 'hidden',
      }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Chip label="Opening Sale Discount 50%" sx={{ bgcolor: 'hsl(45,100%,51%)', color: 'hsl(207,29%,17%)', fontWeight: 600, mb: 2 }} />
              <Typography variant="h2" fontWeight={800} sx={{ color: 'hsl(207,29%,17%)', lineHeight: 1.1, fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
                SuperMarket For<br />Fresh Grocery
              </Typography>
              <Typography variant="h6" sx={{ color: 'hsl(210,7%,46%)', mt: 2, fontWeight: 400, maxWidth: 450 }}>
                Introduced a new model for online grocery shopping and convenient home delivery.
              </Typography>
              <Button component={Link} to="/shop" variant="contained" size="large" endIcon={<ArrowForward />}
                sx={{ mt: 3, bgcolor: 'hsl(207,29%,17%)', '&:hover': { bgcolor: 'hsl(207,29%,12%)' }, textTransform: 'none', fontWeight: 600, px: 4, py: 1.5, borderRadius: 2 }}>
                Shop Now
              </Button>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }} sx={{ display: { xs: 'none', md: 'block' }, textAlign: 'center' }}>
              <Box component="img" src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&h=400&fit=crop"
                alt="Fresh groceries" sx={{ borderRadius: 4, maxWidth: '100%', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }} />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features */}
      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Grid container spacing={3}>
          {features.map(f => (
            <Grid size={{ xs: 6, md: 3 }} key={f.title}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', p: 2 }}>
                {f.icon}
                <Typography fontWeight={600} mt={1}>{f.title}</Typography>
                <Typography variant="body2" color="text.secondary">{f.desc}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Categories */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h5" fontWeight={700}>Featured Categories</Typography>
          <Button component={Link} to="/shop" sx={{ color: 'hsl(120,89%,34%)', textTransform: 'none', fontWeight: 600 }}>
            View All →
          </Button>
        </Box>
        <Grid container spacing={3}>
          {categories.map(cat => (
            <Grid size={{ xs: 6, sm: 3 }} key={cat}>
              <Card component={Link} to={`/shop?category=${cat}`}
                sx={{ textDecoration: 'none', borderRadius: 3, overflow: 'hidden', textAlign: 'center', p: 3,
                  border: '1px solid', borderColor: 'divider', boxShadow: 'none',
                  transition: 'all 0.3s', '&:hover': { boxShadow: 3, borderColor: 'hsl(120,89%,34%)' } }}>
                <CardMedia component="img" image={categoryImages[cat] || ''} alt={cat}
                  sx={{ width: 80, height: 80, objectFit: 'cover', borderRadius: '50%', mx: 'auto' }} />
                <CardContent sx={{ p: '8px !important' }}>
                  <Typography variant="body2" fontWeight={600} textTransform="capitalize">{cat}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Featured Products */}
      <Box sx={{ bgcolor: 'white', py: 5 }}>
        <Container maxWidth="lg">
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
            <Typography variant="h5" fontWeight={700}>Popular Products</Typography>
            <Button component={Link} to="/shop" sx={{ color: 'hsl(120,89%,34%)', textTransform: 'none', fontWeight: 600 }}>
              View All →
            </Button>
          </Box>
          {loading ? <ProductGridSkeleton count={8} /> : (
            <Grid container spacing={3}>
              {featuredProducts.map(p => (
                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={p.id}>
                  <ProductCard product={p} />
                </Grid>
              ))}
            </Grid>
          )}
        </Container>
      </Box>

      {/* Banner */}
      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Box sx={{
          background: 'linear-gradient(135deg, hsl(207,29%,17%) 0%, hsl(207,40%,25%) 100%)',
          borderRadius: 4, p: { xs: 4, md: 6 }, color: 'white', textAlign: 'center',
        }}>
          <Typography variant="h4" fontWeight={700} mb={1}>Get 25% Off Your First Order</Typography>
          <Typography variant="body1" sx={{ opacity: 0.8, mb: 3, maxWidth: 500, mx: 'auto' }}>
            Sign up and start saving today. Fresh products at unbeatable prices.
          </Typography>
          <Button component={Link} to="/register" variant="contained" size="large"
            sx={{ bgcolor: 'hsl(120,89%,34%)', '&:hover': { bgcolor: 'hsl(120,89%,28%)' }, textTransform: 'none', fontWeight: 600, px: 4, borderRadius: 2 }}>
            Sign Up Now
          </Button>
        </Box>
      </Container>

      {/* Top Rated */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h5" fontWeight={700} mb={3}>Top Rated Products</Typography>
        <Grid container spacing={3}>
          {popularProducts.map(p => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={p.id}>
              <Card component={Link} to={`/product/${p.id}`} sx={{ textDecoration: 'none', display: 'flex', alignItems: 'center', p: 2, borderRadius: 2, border: '1px solid', borderColor: 'divider', boxShadow: 'none', transition: 'all 0.3s', '&:hover': { boxShadow: 3 } }}>
                <CardMedia component="img" image={p.image} alt={p.title} sx={{ width: 60, height: 60, objectFit: 'contain', mr: 2 }} />
                <Box>
                  <Typography variant="body2" fontWeight={600} sx={{ display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{p.title}</Typography>
                  <Rating value={p.rating.rate} size="small" readOnly precision={0.1} />
                  <Typography variant="subtitle2" fontWeight={700}>${p.price.toFixed(2)}</Typography>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
};

export default HomePage;
