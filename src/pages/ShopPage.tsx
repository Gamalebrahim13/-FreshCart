import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Container, Typography, Box, Grid, FormControl, Select, MenuItem, InputLabel,
  Slider, Button, Chip, Pagination, TextField, InputAdornment,
} from '@mui/material';
import { Search, FilterList, Close } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchProducts, fetchCategories, setCategory, setSortBy } from '../features/products/productsSlice';
import ProductCard from '../components/ProductCard';
import { ProductGridSkeleton } from '../components/Skeletons';
import { Helmet } from 'react-helmet-async';

const ITEMS_PER_PAGE = 8;

const ShopPage = () => {
  const dispatch = useAppDispatch();
  const { products, categories, loading, filters } = useAppSelector(s => s.products);
  const [searchParams] = useSearchParams();
  const [priceRange, setPriceRange] = useState<number[]>([0, 1000]);
  const [page, setPage] = useState(1);
  const [localSearch, setLocalSearch] = useState('');

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) dispatch(setCategory(cat));
  }, [searchParams, dispatch]);

  const filtered = useMemo(() => {
    let result = [...products];
    if (filters.category) result = result.filter(p => p.category === filters.category);
    if (localSearch) result = result.filter(p => p.title.toLowerCase().includes(localSearch.toLowerCase()));
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    switch (filters.sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating.rate - a.rating.rate); break;
      case 'name': result.sort((a, b) => a.title.localeCompare(b.title)); break;
    }
    return result;
  }, [products, filters, priceRange, localSearch]);

  const paginated = useMemo(() => filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE), [filtered, page]);
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  return (
    <>
      <Helmet><title>Shop - FreshCart</title></Helmet>
      <Box sx={{ bgcolor: 'hsl(150,7%,95%)', py: 4 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" fontWeight={700} mb={1}>Shop</Typography>
          <Typography color="text.secondary" mb={3}>Browse our wide range of products</Typography>

          {/* Filters */}
          <Box sx={{ bgcolor: 'white', p: 3, borderRadius: 2, mb: 4, border: '1px solid', borderColor: 'divider' }}>
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <FilterList /> <Typography fontWeight={600}>Filters</Typography>
            </Box>
            <Grid container spacing={2} alignItems="center">
              <Grid size={{ xs: 12, sm: 3 }}>
                <TextField fullWidth size="small" placeholder="Search products..." value={localSearch}
                  onChange={e => { setLocalSearch(e.target.value); setPage(1); }}
                  InputProps={{ startAdornment: <InputAdornment position="start"><Search /></InputAdornment> }} />
              </Grid>
              <Grid size={{ xs: 12, sm: 3 }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Category</InputLabel>
                  <Select value={filters.category} label="Category" onChange={e => { dispatch(setCategory(e.target.value)); setPage(1); }}>
                    <MenuItem value="">All Categories</MenuItem>
                    {categories.map(c => <MenuItem key={c} value={c} sx={{ textTransform: 'capitalize' }}>{c}</MenuItem>)}
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, sm: 3 }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Sort By</InputLabel>
                  <Select value={filters.sortBy} label="Sort By" onChange={e => dispatch(setSortBy(e.target.value))}>
                    <MenuItem value="default">Default</MenuItem>
                    <MenuItem value="price-asc">Price: Low to High</MenuItem>
                    <MenuItem value="price-desc">Price: High to Low</MenuItem>
                    <MenuItem value="rating">Top Rated</MenuItem>
                    <MenuItem value="name">Name A-Z</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, sm: 3 }}>
                <Typography variant="caption" color="text.secondary">Price Range: ${priceRange[0]} - ${priceRange[1]}</Typography>
                <Slider value={priceRange} onChange={(_, v) => { setPriceRange(v as number[]); setPage(1); }}
                  min={0} max={1000} valueLabelDisplay="auto"
                  sx={{ color: 'hsl(120,89%,34%)' }} />
              </Grid>
            </Grid>
            {(filters.category || localSearch) && (
              <Box display="flex" gap={1} mt={2} flexWrap="wrap">
                {filters.category && <Chip label={filters.category} onDelete={() => dispatch(setCategory(''))} size="small" />}
                {localSearch && <Chip label={`Search: ${localSearch}`} onDelete={() => setLocalSearch('')} size="small" />}
                <Button size="small" startIcon={<Close />} onClick={() => { dispatch(setCategory('')); setLocalSearch(''); setPriceRange([0, 1000]); }}
                  sx={{ textTransform: 'none', color: 'hsl(0,84%,60%)' }}>Clear All</Button>
              </Box>
            )}
          </Box>

          {/* Results */}
          <Typography variant="body2" color="text.secondary" mb={2}>{filtered.length} products found</Typography>
          {loading ? <ProductGridSkeleton /> : (
            <>
              {paginated.length === 0 ? (
                <Box textAlign="center" py={8}>
                  <Typography variant="h6" color="text.secondary">No products found matching your criteria.</Typography>
                </Box>
              ) : (
                <Grid container spacing={3}>
                  {paginated.map(p => (
                    <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={p.id}>
                      <ProductCard product={p} />
                    </Grid>
                  ))}
                </Grid>
              )}
              {totalPages > 1 && (
                <Box display="flex" justifyContent="center" mt={4}>
                  <Pagination count={totalPages} page={page} onChange={(_, v) => setPage(v)}
                    sx={{ '& .Mui-selected': { bgcolor: 'hsl(120,89%,34%) !important', color: 'white' } }} />
                </Box>
              )}
            </>
          )}
        </Container>
      </Box>
    </>
  );
};

export default ShopPage;
