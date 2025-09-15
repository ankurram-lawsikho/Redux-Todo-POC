import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './slices/todosSlice';
import uiReducer from './slices/uiSlice';
import userReducer from './slices/userSlice';
import externalDataReducer from './slices/externalDataSlice';

export const store = configureStore({
  reducer: {
    todos: todosReducer,
    ui: uiReducer,
    user: userReducer,
    externalData: externalDataReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
