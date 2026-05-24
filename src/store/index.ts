import { configureStore } from '@reduxjs/toolkit';
import cvReducer from './slices/cvSlice';
import jobReducer from './slices/jobSlice';

export const store = configureStore({
  reducer: {
    cv: cvReducer,
    job: jobReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
