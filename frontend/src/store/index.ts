import { configureStore } from '@reduxjs/toolkit';

// 创建一个简单的认证状态
const authSlice = {
  name: 'auth',
  initialState: {
    isAuthenticated: false,
    loading: false,
    user: null,
  },
  reducers: {},
};

export const store = configureStore({
  reducer: {
    auth: (state = authSlice.initialState) => state,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;