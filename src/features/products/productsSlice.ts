import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { productApi } from '../../services/api';
import type { Product, ProductsState } from '../../types';

const initialState: ProductsState = {
  products: [],
  product: null,
  categories: [],
  loading: false,
  error: null,
  filters: {
    category: '',
    sortBy: 'default',
    priceRange: [0, 1000],
    searchQuery: '',
  },
};

export const fetchProducts = createAsyncThunk('products/fetchAll', async () => {
  const { data } = await productApi.getAll();
  return data as Product[];
});

export const fetchProduct = createAsyncThunk('products/fetchOne', async (id: number) => {
  const { data } = await productApi.getById(id);
  return data as Product;
});

export const fetchCategories = createAsyncThunk('products/fetchCategories', async () => {
  const { data } = await productApi.getCategories();
  return data as string[];
});

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<string>) => {
      state.filters.category = action.payload;
    },
    setSortBy: (state, action: PayloadAction<string>) => {
      state.filters.sortBy = action.payload;
    },
    setPriceRange: (state, action: PayloadAction<[number, number]>) => {
      state.filters.priceRange = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.filters.searchQuery = action.payload;
    },
    clearProduct: (state) => {
      state.product = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.loading = true; })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch products';
      })
      .addCase(fetchProduct.pending, (state) => { state.loading = true; })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload;
      })
      .addCase(fetchProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch product';
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      });
  },
});

export const { setCategory, setSortBy, setPriceRange, setSearchQuery, clearProduct } = productsSlice.actions;
export default productsSlice.reducer;
