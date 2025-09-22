import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Producer, CreateProducerDto, UpdateProducerDto, FilterParams } from '../../types';
import * as producersApi from '../../services/producersApi';

interface ProducersState {
  producers: Producer[];
  currentProducer: Producer | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  loading: boolean;
  error: string | null;
}

const initialState: ProducersState = {
  producers: [],
  currentProducer: null,
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
  loading: false,
  error: null,
};

// Async thunks
export const fetchProducers = createAsyncThunk(
  'producers/fetchProducers',
  async (params: FilterParams = {}) => {
    const response = await producersApi.getProducers(params);
    return response;
  }
);

export const fetchProducerById = createAsyncThunk(
  'producers/fetchProducerById',
  async (id: string) => {
    const response = await producersApi.getProducerById(id);
    return response;
  }
);

export const createProducer = createAsyncThunk(
  'producers/createProducer',
  async (producerData: CreateProducerDto) => {
    const response = await producersApi.createProducer(producerData);
    return response;
  }
);

export const updateProducer = createAsyncThunk(
  'producers/updateProducer',
  async ({ id, data }: { id: string; data: UpdateProducerDto }) => {
    const response = await producersApi.updateProducer(id, data);
    return response;
  }
);

export const deleteProducer = createAsyncThunk(
  'producers/deleteProducer',
  async (id: string) => {
    await producersApi.deleteProducer(id);
    return id;
  }
);

const producersSlice = createSlice({
  name: 'producers',
  initialState,
  reducers: {
    clearCurrentProducer: (state) => {
      state.currentProducer = null;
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
    // Fetch Producers
    builder
      .addCase(fetchProducers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducers.fulfilled, (state, action) => {
        state.loading = false;
        state.producers = action.payload.data;
        state.total = action.payload.total || 0;
        state.page = action.payload.page || 1;
        state.limit = action.payload.limit || 10;
        state.totalPages = action.payload.totalPages || 0;
      })
      .addCase(fetchProducers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao carregar produtores';
      });

    // Fetch Producer by ID
    builder
      .addCase(fetchProducerById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducerById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProducer = action.payload;
      })
      .addCase(fetchProducerById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao carregar produtor';
      });

    // Create Producer
    builder
      .addCase(createProducer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProducer.fulfilled, (state, action) => {
        state.loading = false;
        state.producers.unshift(action.payload);
        state.total += 1;
      })
      .addCase(createProducer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao criar produtor';
      });

    // Update Producer
    builder
      .addCase(updateProducer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProducer.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.producers.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          state.producers[index] = action.payload;
        }
        if (state.currentProducer?.id === action.payload.id) {
          state.currentProducer = action.payload;
        }
      })
      .addCase(updateProducer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao atualizar produtor';
      });

    // Delete Producer
    builder
      .addCase(deleteProducer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProducer.fulfilled, (state, action) => {
        state.loading = false;
        state.producers = state.producers.filter(p => p.id !== action.payload);
        state.total -= 1;
        if (state.currentProducer?.id === action.payload) {
          state.currentProducer = null;
        }
      })
      .addCase(deleteProducer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao deletar produtor';
      });
  },
});

export const {
  clearCurrentProducer,
  clearError,
  setPage,
  setLimit,
} = producersSlice.actions;

export default producersSlice.reducer;
