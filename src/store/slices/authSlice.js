import { createSlice } from '@reduxjs/toolkit';

const storedUser = localStorage.getItem('auth_user');

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isLoggedIn: !!storedUser,
    user: storedUser ? JSON.parse(storedUser) : null,
  },
  reducers: {
    login(state, action) {
      state.isLoggedIn = true;
      state.user = action.payload;
      localStorage.setItem('auth_user', JSON.stringify(action.payload));
    },
    logout(state) {
      state.isLoggedIn = false;
      state.user = null;
      localStorage.removeItem('auth_user');
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
