import { memo } from 'react';
import { Card, CardMedia, CardContent, Typography, Box, IconButton, Rating, Chip } from '@mui/material';
import { FavoriteBorder, Favorite, ShoppingCart, Visibility } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { addToCart } from '../features/cart/cartSlice';
import { toggleWishlist } from '../features/wishlist/wishlistSlice';
import type { Product } from '../types';
import { toast } from 'react-toastify';

interface Props { product: Product; }

const ProductCard = memo(({ product }: Props) => {
  const dispatch = useAppDispatch();
  const isWishlisted = useAppSelector(s => s.wishlist.items.some(i => i.id === product.id));

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart(product));
    toast.success('Added to cart!');
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product));
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const discount = Math.floor(Math.random() * 30) + 10;

  return (
    <Card sx={{
      height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 2,
      border: '1px solid', borderColor: 'divider', boxShadow: 'none', position: 'relative',
      transition: 'all 0.3s ease',
      '&:hover': { boxShadow: '0 8px 25px rgba(0,0,0,0.1)', transform: 'translateY(-4px)' },
      '&:hover .product-actions': { opacity: 1 },
    }}>
      <Chip label={`${discount}% OFF`} size="small"
        sx={{ position: 'absolute', top: 12, left: 12, zIndex: 1, bgcolor: 'hsl(0,84%,60%)', color: 'white', fontWeight: 600, fontSize: 11 }} />

      <Box component={Link} to={`/product/${product.id}`} sx={{ textDecoration: 'none', position: 'relative' }}>
        <CardMedia component="img" image={product.image} alt={product.title}
          sx={{ height: 200, objectFit: 'contain', p: 3, bgcolor: 'white' }} />
        <Box className="product-actions" sx={{
          position: 'absolute', top: 8, right: 8, display: 'flex', flexDirection: 'column', gap: 0.5,
          opacity: 0, transition: 'opacity 0.3s ease',
        }}>
          <IconButton size="small" onClick={handleToggleWishlist}
            sx={{ bgcolor: 'white', boxShadow: 1, '&:hover': { bgcolor: 'hsl(150,7%,95%)' } }}>
            {isWishlisted ? <Favorite sx={{ color: 'red' }} fontSize="small" /> : <FavoriteBorder fontSize="small" />}
          </IconButton>
          <IconButton size="small"
            sx={{ bgcolor: 'white', boxShadow: 1, '&:hover': { bgcolor: 'hsl(150,7%,95%)' } }}>
            <Visibility fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 2 }}>
        <Typography variant="caption" color="text.secondary" textTransform="capitalize">{product.category}</Typography>
        <Typography component={Link} to={`/product/${product.id}`} variant="body2" fontWeight={600}
          sx={{ textDecoration: 'none', color: 'inherit', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', mt: 0.5, minHeight: 40 }}>
          {product.title}
        </Typography>
        <Box display="flex" alignItems="center" gap={0.5} mt={1}>
          <Rating value={product.rating.rate} precision={0.1} size="small" readOnly />
          <Typography variant="caption" color="text.secondary">({product.rating.count})</Typography>
        </Box>
        <Box display="flex" alignItems="center" justifyContent="space-between" mt="auto" pt={1.5}>
          <Box>
            <Typography variant="subtitle1" fontWeight={700} sx={{ color: 'hsl(207,29%,17%)' }}>
              ${product.price.toFixed(2)}
            </Typography>
            <Typography variant="caption" sx={{ textDecoration: 'line-through', color: 'text.secondary' }}>
              ${(product.price * (1 + discount / 100)).toFixed(2)}
            </Typography>
          </Box>
          <IconButton onClick={handleAddToCart}
            sx={{ bgcolor: 'hsl(120,89%,34%)', color: 'white', '&:hover': { bgcolor: 'hsl(120,89%,28%)' }, width: 36, height: 36 }}>
            <ShoppingCart fontSize="small" />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
});

ProductCard.displayName = 'ProductCard';
export default ProductCard;
