import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Farm, CreateFarmDto, UpdateFarmDto } from '../../types';
import * as farmsApi from '../../services/farmsApi';

interface FilterParams {
  search?: string;
  state?: string;
  producerId?: string;
  page?: number;
  limit?: number;
}

interface FarmsState {
  farms: Farm[];
  currentFarm: Farm | null;
  loading: boolean;
  error: string | null;
  total: number;
  page: number;
  limit: number;
}

const initialState: FarmsState = {
  farms: [],
  currentFarm: null,
  loading: false,
  error: null,
  total: 0,
  page: 1,
  limit: 10,
};

// Async thunks
export const fetchFarms = createAsyncThunk(
  'farms/fetchFarms',
  async (params: FilterParams = {}) => {
    const response = await farmsApi.getFarms(params);
    return response;
  }
);

export const fetchFarmById = createAsyncThunk(
  'farms/fetchFarmById',
  async (id: string) => {
    const response = await farmsApi.getFarmById(id);
    return response;
  }
);

export const createFarm = createAsyncThunk(
  'farms/createFarm',
  async (farmData: CreateFarmDto) => {
    const response = await farmsApi.createFarm(farmData);
    return response;
  }
);

export const updateFarm = createAsyncThunk(
  'farms/updateFarm',
  async ({ id, data }: { id: string; data: UpdateFarmDto }) => {
    const response = await farmsApi.updateFarm(id, data);
    return response;
  }
);

export const deleteFarm = createAsyncThunk(
  'farms/deleteFarm',
  async (id: string) => {
    await farmsApi.deleteFarm(id);
    return id;
  }
);

export const fetchFarmsByProducer = createAsyncThunk(
  'farms/fetchFarmsByProducer',
  async (producerId: string) => {
    const response = await farmsApi.getFarmsByProducer(producerId);
    return response;
  }
);

const farmsSlice = createSlice({
  name: 'farms',
  initialState,
  reducers: {
    clearCurrentFarm: (state) => {
      state.currentFarm = null;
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
      // Fetch farms
      .addCase(fetchFarms.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFarms.fulfilled, (state, action) => {
        state.loading = false;
        state.farms = action.payload.data;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
      })
      .addCase(fetchFarms.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao carregar fazendas';
      })
      
      // Fetch farm by ID
      .addCase(fetchFarmById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFarmById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentFarm = action.payload;
      })
      .addCase(fetchFarmById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao carregar fazenda';
      })
      
      // Create farm
      .addCase(createFarm.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createFarm.fulfilled, (state, action) => {
        state.loading = false;
        state.farms.unshift(action.payload);
        state.total += 1;
      })
      .addCase(createFarm.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao criar fazenda';
      })
      
      // Update farm
      .addCase(updateFarm.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateFarm.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.farms.findIndex(farm => farm.id === action.payload.id);
        if (index !== -1) {
          state.farms[index] = action.payload;
        }
        if (state.currentFarm?.id === action.payload.id) {
          state.currentFarm = action.payload;
        }
      })
      .addCase(updateFarm.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao atualizar fazenda';
      })
      
      // Delete farm
      .addCase(deleteFarm.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteFarm.fulfilled, (state, action) => {
        state.loading = false;
        state.farms = state.farms.filter(farm => farm.id !== action.payload);
        state.total -= 1;
        if (state.currentFarm?.id === action.payload) {
          state.currentFarm = null;
        }
      })
      .addCase(deleteFarm.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao excluir fazenda';
      })
      
      // Fetch farms by producer
      .addCase(fetchFarmsByProducer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFarmsByProducer.fulfilled, (state, action) => {
        state.loading = false;
        state.farms = action.payload;
      })
      .addCase(fetchFarmsByProducer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao carregar fazendas do produtor';
      });
  },
});

export const { clearCurrentFarm, clearError, setPage, setLimit } = farmsSlice.actions;
export default farmsSlice.reducer;