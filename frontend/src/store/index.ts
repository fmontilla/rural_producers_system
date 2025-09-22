import { configureStore } from '@reduxjs/toolkit';
import producersReducer from './slices/producersSlice';
import farmsReducer from './slices/farmsSlice';
import cropsReducer from './slices/cropsSlice';
import dashboardReducer from './slices/dashboardSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    producers: producersReducer,
    farms: farmsReducer,
    crops: cropsReducer,
    dashboard: dashboardReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
