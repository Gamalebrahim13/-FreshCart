import { useState } from 'react';
import {
  AppBar, Toolbar, Container, Typography, Box, IconButton, Badge, InputBase,
  Button, Menu, MenuItem, Drawer, List, ListItemButton, ListItemText, ListItemIcon, useMediaQuery, useTheme,
} from '@mui/material';
import {
  Search, ShoppingCart, FavoriteBorder, Person, Menu as MenuIcon,
  DarkMode, LightMode, Close, Home, Store, Login, Logout,
} from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import { logout } from '../features/auth/authSlice';
import { setSearchQuery } from '../features/products/productsSlice';
import { useThemeMode } from '../hooks/useThemeMode';

const Header = () => {
  const { totalItems } = useAppSelector(s => s.cart);
  const wishlistCount = useAppSelector(s => s.wishlist.items.length);
  const { isAuthenticated, user } = useAppSelector(s => s.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { mode, toggleTheme } = useThemeMode();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setSearchQuery(searchVal));
    navigate('/shop');
  };

  const handleLogout = () => {
    dispatch(logout());
    setAnchorEl(null);
    navigate('/');
  };

  return (
    <>
      {/* Top Bar */}
      <Box sx={{ bgcolor: 'hsl(207,29%,17%)', color: 'white', py: 0.5 }}>
        <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="caption">Super Value Deals — Save more with coupons</Typography>
          <Box display="flex" alignItems="center" gap={1}>
            <IconButton size="small" onClick={toggleTheme} sx={{ color: 'white' }}>
              {mode === 'dark' ? <LightMode fontSize="small" /> : <DarkMode fontSize="small" />}
            </IconButton>
          </Box>
        </Container>
      </Box>

      {/* Main Header */}
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'white', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ gap: 2, minHeight: { xs: 64, md: 72 } }}>
            {isMobile && (
              <IconButton onClick={() => setDrawerOpen(true)} sx={{ color: 'hsl(207,29%,17%)' }}>
                <MenuIcon />
              </IconButton>
            )}

            <Typography component={Link} to="/" variant="h5" fontWeight={800}
              sx={{ color: 'hsl(120,89%,34%)', textDecoration: 'none', flexShrink: 0, display: 'flex', alignItems: 'center', gap: 0.5 }}>
              🛒 FreshCart
            </Typography>

            {/* Search Bar */}
            <Box component="form" onSubmit={handleSearch}
              sx={{ flex: 1, display: { xs: 'none', md: 'flex' }, bgcolor: 'hsl(150,7%,95%)', borderRadius: 2, px: 2, alignItems: 'center', maxWidth: 500 }}>
              <Search sx={{ color: 'hsl(210,7%,46%)' }} />
              <InputBase placeholder="Search for products" value={searchVal} onChange={e => setSearchVal(e.target.value)}
                sx={{ ml: 1, flex: 1, fontSize: 14 }} />
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, md: 1 }, ml: 'auto' }}>
              <IconButton component={Link} to="/wishlist" sx={{ color: 'hsl(207,29%,17%)' }}>
                <Badge badgeContent={wishlistCount} color="error"><FavoriteBorder /></Badge>
              </IconButton>
              <IconButton component={Link} to="/cart" sx={{ color: 'hsl(207,29%,17%)' }}>
                <Badge badgeContent={totalItems} sx={{ '& .MuiBadge-badge': { bgcolor: 'hsl(120,89%,34%)', color: 'white' } }}>
                  <ShoppingCart />
                </Badge>
              </IconButton>

              {isAuthenticated ? (
                <>
                  <IconButton onClick={e => setAnchorEl(e.currentTarget)} sx={{ color: 'hsl(207,29%,17%)' }}>
                    <Person />
                  </IconButton>
                  <Menu anchorEl={anchorEl} open={!!anchorEl} onClose={() => setAnchorEl(null)}>
                    <MenuItem sx={{ pointerEvents: 'none' }}>
                      <Typography variant="body2" fontWeight={600}>Hi, {user?.name?.firstname || 'User'}</Typography>
                    </MenuItem>
                    <MenuItem component={Link} to="/profile" onClick={() => setAnchorEl(null)}>Profile</MenuItem>
                    <MenuItem onClick={handleLogout}>Logout</MenuItem>
                  </Menu>
                </>
              ) : (
                <Button component={Link} to="/login" variant="contained" size="small"
                  sx={{ bgcolor: 'hsl(120,89%,34%)', '&:hover': { bgcolor: 'hsl(120,89%,28%)' }, textTransform: 'none', fontWeight: 600, display: { xs: 'none', md: 'flex' } }}>
                  Sign In
                </Button>
              )}
            </Box>
          </Toolbar>
        </Container>

        {/* Navigation */}
        {!isMobile && (
          <Box sx={{ bgcolor: 'white', borderTop: '1px solid', borderColor: 'divider' }}>
            <Container maxWidth="lg">
              <Box sx={{ display: 'flex', gap: 0.5, py: 0.5 }}>
                <Button component={Link} to="/" sx={{ color: 'hsl(207,29%,17%)', textTransform: 'none', fontSize: 14, fontWeight: 500 }}>Home</Button>
                <Button component={Link} to="/shop" sx={{ color: 'hsl(207,29%,17%)', textTransform: 'none', fontSize: 14, fontWeight: 500 }}>Shop</Button>
                <Button component={Link} to="/shop?category=electronics" sx={{ color: 'hsl(207,29%,17%)', textTransform: 'none', fontSize: 14, fontWeight: 500 }}>Electronics</Button>
                <Button component={Link} to="/shop?category=jewelery" sx={{ color: 'hsl(207,29%,17%)', textTransform: 'none', fontSize: 14, fontWeight: 500 }}>Jewelery</Button>
                <Button component={Link} to="/shop?category=men's clothing" sx={{ color: 'hsl(207,29%,17%)', textTransform: 'none', fontSize: 14, fontWeight: 500 }}>Men's</Button>
                <Button component={Link} to="/shop?category=women's clothing" sx={{ color: 'hsl(207,29%,17%)', textTransform: 'none', fontSize: 14, fontWeight: 500 }}>Women's</Button>
              </Box>
            </Container>
          </Box>
        )}
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 280, p: 2 }}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h6" fontWeight={700} sx={{ color: 'hsl(120,89%,34%)' }}>🛒 FreshCart</Typography>
            <IconButton onClick={() => setDrawerOpen(false)}><Close /></IconButton>
          </Box>

          {/* Mobile Search */}
          <Box component="form" onSubmit={handleSearch}
            sx={{ display: 'flex', bgcolor: 'hsl(150,7%,95%)', borderRadius: 2, px: 2, py: 0.5, mb: 2, alignItems: 'center' }}>
            <Search sx={{ color: 'hsl(210,7%,46%)' }} />
            <InputBase placeholder="Search..." value={searchVal} onChange={e => setSearchVal(e.target.value)} sx={{ ml: 1, flex: 1, fontSize: 14 }} />
          </Box>

          <List>
            {[
              { icon: <Home />, label: 'Home', to: '/' },
              { icon: <Store />, label: 'Shop', to: '/shop' },
              { icon: <ShoppingCart />, label: 'Cart', to: '/cart' },
              { icon: <FavoriteBorder />, label: 'Wishlist', to: '/wishlist' },
            ].map(item => (
              <ListItemButton key={item.to} component={Link} to={item.to} onClick={() => setDrawerOpen(false)}>
                <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
            {isAuthenticated ? (
              <>
                <ListItemButton component={Link} to="/profile" onClick={() => setDrawerOpen(false)}>
                  <ListItemIcon sx={{ minWidth: 40 }}><Person /></ListItemIcon>
                  <ListItemText primary="Profile" />
                </ListItemButton>
                <ListItemButton onClick={() => { handleLogout(); setDrawerOpen(false); }}>
                  <ListItemIcon sx={{ minWidth: 40 }}><Logout /></ListItemIcon>
                  <ListItemText primary="Logout" />
                </ListItemButton>
              </>
            ) : (
              <ListItemButton component={Link} to="/login" onClick={() => setDrawerOpen(false)}>
                <ListItemIcon sx={{ minWidth: 40 }}><Login /></ListItemIcon>
                <ListItemText primary="Sign In" />
              </ListItemButton>
            )}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Header;
