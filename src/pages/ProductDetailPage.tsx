import { useEffect, useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Container, Typography, Box, Grid, Button, Rating, Chip, IconButton, Tab, Tabs,
  Avatar, LinearProgress, Divider,
} from '@mui/material';
import { ShoppingCart, FavoriteBorder, Favorite, Add, Remove, ArrowBack } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchProduct, clearProduct, fetchProducts } from '../features/products/productsSlice';
import { addToCart } from '../features/cart/cartSlice';
import { toggleWishlist } from '../features/wishlist/wishlistSlice';
import { ProductDetailSkeleton } from '../components/Skeletons';
import ProductCard from '../components/ProductCard';
import { toast } from 'react-toastify';
import { Helmet } from 'react-helmet-async';

const fakeReviews = [
  { name: 'John D.', rating: 5, comment: 'Excellent product! Highly recommended.', date: '2 days ago' },
  { name: 'Sarah M.', rating: 4, comment: 'Great quality, fast shipping.', date: '1 week ago' },
  { name: 'Mike R.', rating: 4, comment: 'Good value for the price. Would buy again.', date: '2 weeks ago' },
];

const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { product, products, loading } = useAppSelector(s => s.products);
  const isWishlisted = useAppSelector(s => s.wishlist.items.some(i => i.id === product?.id));
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState(0);

  useEffect(() => {
    if (id) {
      dispatch(fetchProduct(Number(id)));
      if (products.length === 0) dispatch(fetchProducts());
    }
    return () => { dispatch(clearProduct()); };
  }, [id, dispatch]);

  const related = useMemo(() =>
    products.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4),
    [products, product]
  );

  if (loading || !product) return <Container maxWidth="lg" sx={{ py: 5 }}><ProductDetailSkeleton /></Container>;

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) dispatch(addToCart(product));
    toast.success(`Added ${qty} item(s) to cart!`);
  };

  return (
    <>
      <Helmet><title>{`${product.title} - FreshCart`}</title></Helmet>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Button component={Link} to="/shop" startIcon={<ArrowBack />}
          sx={{ mb: 3, textTransform: 'none', color: 'hsl(207,29%,17%)' }}>Back to Shop</Button>

        <Grid container spacing={5}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Box sx={{
              bgcolor: 'white', borderRadius: 3, p: 4, border: '1px solid', borderColor: 'divider',
              display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 400,
            }}>
              <Box component="img" src={product.image} alt={product.title}
                sx={{ maxWidth: '100%', maxHeight: 350, objectFit: 'contain' }} />
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Chip label={product.category} size="small" sx={{ textTransform: 'capitalize', mb: 1.5, bgcolor: 'hsl(150,7%,95%)' }} />
            <Typography variant="h4" fontWeight={700} sx={{ lineHeight: 1.3 }}>{product.title}</Typography>

            <Box display="flex" alignItems="center" gap={1} mt={1.5}>
              <Rating value={product.rating.rate} precision={0.1} readOnly />
              <Typography variant="body2" color="text.secondary">({product.rating.count} reviews)</Typography>
              <Chip label="In Stock" size="small" sx={{ bgcolor: 'hsl(120,50%,92%)', color: 'hsl(120,89%,28%)', fontWeight: 600, ml: 1 }} />
            </Box>

            <Typography variant="h3" fontWeight={800} sx={{ mt: 2, color: 'hsl(120,89%,28%)' }}>
              ${product.price.toFixed(2)}
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.7 }}>{product.description}</Typography>

            <Divider sx={{ my: 3 }} />

            <Box display="flex" alignItems="center" flexWrap="wrap" sx={{ gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
                <IconButton onClick={() => setQty(q => Math.max(1, q - 1))}><Remove /></IconButton>
                <Typography sx={{ px: 2, minWidth: 40, textAlign: 'center' }}>{qty}</Typography>
                <IconButton onClick={() => setQty(q => q + 1)}><Add /></IconButton>
              </Box>
              <Button variant="contained" startIcon={<ShoppingCart />} onClick={handleAddToCart}
                sx={{ bgcolor: 'hsl(120,89%,34%)', '&:hover': { bgcolor: 'hsl(120,89%,28%)' }, textTransform: 'none', fontWeight: 600, px: 4, py: 1.5, borderRadius: 2 }}>
                Add to Cart
              </Button>
              <IconButton onClick={() => { dispatch(toggleWishlist(product)); toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist'); }}
                sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
                {isWishlisted ? <Favorite sx={{ color: 'red' }} /> : <FavoriteBorder />}
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        {/* Tabs */}
        <Box sx={{ mt: 6 }}>
          <Tabs value={tab} onChange={(_, v) => setTab(v)}
            sx={{ '& .Mui-selected': { color: 'hsl(120,89%,34%)' }, '& .MuiTabs-indicator': { bgcolor: 'hsl(120,89%,34%)' } }}>
            <Tab label="Description" sx={{ textTransform: 'none', fontWeight: 600 }} />
            <Tab label={`Reviews (${fakeReviews.length})`} sx={{ textTransform: 'none', fontWeight: 600 }} />
          </Tabs>
          <Box sx={{ mt: 3, bgcolor: 'white', p: 3, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
            {tab === 0 && <Typography color="text.secondary" lineHeight={1.8}>{product.description}</Typography>}
            {tab === 1 && (
              <Box>
                {/* Rating Summary */}
                <Box display="flex" gap={4} mb={3} flexWrap="wrap">
                  <Box textAlign="center">
                    <Typography variant="h2" fontWeight={800}>{product.rating.rate}</Typography>
                    <Rating value={product.rating.rate} readOnly precision={0.1} />
                    <Typography variant="body2" color="text.secondary">{product.rating.count} reviews</Typography>
                  </Box>
                  <Box flex={1} minWidth={200}>
                    {[5, 4, 3, 2, 1].map(star => (
                      <Box key={star} display="flex" alignItems="center" gap={1} mb={0.5}>
                        <Typography variant="body2" minWidth={20}>{star}★</Typography>
                        <LinearProgress variant="determinate" value={star === 5 ? 60 : star === 4 ? 30 : 10}
                          sx={{ flex: 1, height: 8, borderRadius: 4, bgcolor: 'hsl(150,7%,95%)',
                            '& .MuiLinearProgress-bar': { bgcolor: 'hsl(45,100%,51%)', borderRadius: 4 } }} />
                      </Box>
                    ))}
                  </Box>
                </Box>
                <Divider sx={{ mb: 3 }} />
                {fakeReviews.map((r, i) => (
                  <Box key={i} mb={3}>
                    <Box display="flex" alignItems="center" gap={1.5} mb={1}>
                      <Avatar sx={{ width: 36, height: 36, bgcolor: 'hsl(120,89%,34%)' }}>{r.name[0]}</Avatar>
                      <Box>
                        <Typography variant="body2" fontWeight={600}>{r.name}</Typography>
                        <Typography variant="caption" color="text.secondary">{r.date}</Typography>
                      </Box>
                      <Rating value={r.rating} size="small" readOnly sx={{ ml: 'auto' }} />
                    </Box>
                    <Typography variant="body2" color="text.secondary">{r.comment}</Typography>
                    {i < fakeReviews.length - 1 && <Divider sx={{ mt: 2 }} />}
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </Box>

        {/* Related Products */}
        {related.length > 0 && (
          <Box sx={{ mt: 6 }}>
            <Typography variant="h5" fontWeight={700} mb={3}>Related Products</Typography>
            <Grid container spacing={3}>
              {related.map(p => (
                <Grid size={{ xs: 12, sm: 6, md: 3 }} key={p.id}>
                  <ProductCard product={p} />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Container>
    </>
  );
};

export default ProductDetailPage;
