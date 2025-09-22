import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Crop, CreateCropDto, UpdateCropDto } from '../../types';
import * as cropsApi from '../../services/cropsApi';

interface FilterParams {
  search?: string;
  cultureType?: string;
  harvestYear?: number;
  farmId?: string;
  page?: number;
  limit?: number;
}

interface CropStatistics {
  cultureStatistics: Array<{
    culture: string;
    count: number;
    totalArea: number;
  }>;
  harvestYearStatistics: Array<{
    year: number;
    count: number;
    totalArea: number;
  }>;
  totalProductivity: number;
}

interface CropsState {
  crops: Crop[];
  currentCrop: Crop | null;
  loading: boolean;
  error: string | null;
  total: number;
  page: number;
  limit: number;
  statistics: CropStatistics | null;
}

const initialState: CropsState = {
  crops: [],
  currentCrop: null,
  loading: false,
  error: null,
  total: 0,
  page: 1,
  limit: 10,
  statistics: null,
};

// Async thunks
export const fetchCrops = createAsyncThunk(
  'crops/fetchCrops',
  async (params: FilterParams = {}) => {
    const response = await cropsApi.getCrops(params);
    return response;
  }
);

export const fetchCropById = createAsyncThunk(
  'crops/fetchCropById',
  async (id: string) => {
    const response = await cropsApi.getCropById(id);
    return response;
  }
);

export const createCrop = createAsyncThunk(
  'crops/createCrop',
  async (cropData: CreateCropDto) => {
    const response = await cropsApi.createCrop(cropData);
    return response;
  }
);

export const updateCrop = createAsyncThunk(
  'crops/updateCrop',
  async ({ id, data }: { id: string; data: UpdateCropDto }) => {
    const response = await cropsApi.updateCrop(id, data);
    return response;
  }
);

export const deleteCrop = createAsyncThunk(
  'crops/deleteCrop',
  async (id: string) => {
    await cropsApi.deleteCrop(id);
    return id;
  }
);

export const fetchCropsByFarm = createAsyncThunk(
  'crops/fetchCropsByFarm',
  async (farmId: string) => {
    const response = await cropsApi.getCropsByFarm(farmId);
    return response;
  }
);

export const fetchCropsByYear = createAsyncThunk(
  'crops/fetchCropsByYear',
  async (year: number) => {
    const response = await cropsApi.getCropsByYear(year);
    return response;
  }
);

export const fetchCropsStatistics = createAsyncThunk(
  'crops/fetchCropsStatistics',
  async () => {
    const response = await cropsApi.getCropsStatistics();
    return response;
  }
);

const cropsSlice = createSlice({
  name: 'crops',
  initialState,
  reducers: {
    clearCurrentCrop: (state) => {
      state.currentCrop = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    setLimit: (state, action: PayloadAction<number>) => {
      state.limit = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch crops
      .addCase(fetchCrops.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCrops.fulfilled, (state, action) => {
        state.loading = false;
        state.crops = action.payload.data;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
      })
      .addCase(fetchCrops.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao carregar culturas';
      })
      
      // Fetch crop by ID
      .addCase(fetchCropById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCropById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentCrop = action.payload;
      })
      .addCase(fetchCropById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao carregar cultura';
      })
      
      // Create crop
      .addCase(createCrop.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCrop.fulfilled, (state, action) => {
        state.loading = false;
        state.crops.unshift(action.payload);
        state.total += 1;
      })
      .addCase(createCrop.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao criar cultura';
      })
      
      // Update crop
      .addCase(updateCrop.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCrop.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.crops.findIndex(crop => crop.id === action.payload.id);
        if (index !== -1) {
          state.crops[index] = action.payload;
        }
        if (state.currentCrop?.id === action.payload.id) {
          state.currentCrop = action.payload;
        }
      })
      .addCase(updateCrop.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao atualizar cultura';
      })
      
      // Delete crop
      .addCase(deleteCrop.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCrop.fulfilled, (state, action) => {
        state.loading = false;
        state.crops = state.crops.filter(crop => crop.id !== action.payload);
        state.total -= 1;
        if (state.currentCrop?.id === action.payload) {
          state.currentCrop = null;
        }
      })
      .addCase(deleteCrop.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao excluir cultura';
      })
      
      // Fetch crops by farm
      .addCase(fetchCropsByFarm.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCropsByFarm.fulfilled, (state, action) => {
        state.loading = false;
        state.crops = action.payload;
      })
      .addCase(fetchCropsByFarm.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao carregar culturas da fazenda';
      })
      
      // Fetch crops by year
      .addCase(fetchCropsByYear.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCropsByYear.fulfilled, (state, action) => {
        state.loading = false;
        state.crops = action.payload;
      })
      .addCase(fetchCropsByYear.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao carregar culturas do ano';
      })
      
      // Fetch crops statistics
      .addCase(fetchCropsStatistics.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCropsStatistics.fulfilled, (state, action) => {
        state.loading = false;
        state.statistics = action.payload;
      })
      .addCase(fetchCropsStatistics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao carregar estatísticas das culturas';
      });
  },
});

export const { clearCurrentCrop, clearError, setPage, setLimit } = cropsSlice.actions;
export default cropsSlice.reducer;