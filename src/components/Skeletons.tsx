import { Skeleton, Box, Grid } from '@mui/material';

export const ProductCardSkeleton = () => (
  <Box sx={{ bgcolor: 'white', borderRadius: 2, overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
    <Skeleton variant="rectangular" height={200} />
    <Box p={2}>
      <Skeleton width="60%" height={20} />
      <Skeleton width="80%" height={16} sx={{ mt: 1 }} />
      <Box display="flex" justifyContent="space-between" mt={2}>
        <Skeleton width="30%" height={24} />
        <Skeleton variant="circular" width={36} height={36} />
      </Box>
    </Box>
  </Box>
);

export const ProductGridSkeleton = ({ count = 8 }: { count?: number }) => (
  <Grid container spacing={3}>
    {Array.from({ length: count }).map((_, i) => (
      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={i}>
        <ProductCardSkeleton />
      </Grid>
    ))}
  </Grid>
);

export const ProductDetailSkeleton = () => (
  <Grid container spacing={4}>
    <Grid size={{ xs: 12, md: 6 }}>
      <Skeleton variant="rectangular" height={400} sx={{ borderRadius: 2 }} />
    </Grid>
    <Grid size={{ xs: 12, md: 6 }}>
      <Skeleton width="40%" height={20} />
      <Skeleton width="90%" height={36} sx={{ mt: 1 }} />
      <Skeleton width="30%" height={28} sx={{ mt: 2 }} />
      <Skeleton width="100%" height={100} sx={{ mt: 2 }} />
      <Skeleton width="50%" height={48} sx={{ mt: 3, borderRadius: 2 }} />
    </Grid>
  </Grid>
);
