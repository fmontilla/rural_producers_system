import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { DashboardStatistics, RecentActivity } from '../../types';
import * as dashboardApi from '../../services/dashboardApi';

interface DashboardState {
  statistics: DashboardStatistics | null;
  recentActivity: RecentActivity | null;
  loading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  statistics: null,
  recentActivity: null,
  loading: false,
  error: null,
};

export const fetchDashboardStatistics = createAsyncThunk(
  'dashboard/fetchStatistics',
  async () => {
    return await dashboardApi.getDashboardStatistics();
  }
);

export const fetchRecentActivity = createAsyncThunk(
  'dashboard/fetchRecentActivity',
  async () => {
    return await dashboardApi.getRecentActivity();
  }
);

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch Statistics
    builder
      .addCase(fetchDashboardStatistics.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardStatistics.fulfilled, (state, action) => {
        state.loading = false;
        state.statistics = action.payload;
      })
      .addCase(fetchDashboardStatistics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao carregar estatísticas';
      });

    // Fetch Recent Activity
    builder
      .addCase(fetchRecentActivity.fulfilled, (state, action) => {
        state.recentActivity = action.payload;
      });
  },
});

export const { clearError } = dashboardSlice.actions;
export default dashboardSlice.reducer;
