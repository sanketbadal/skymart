import { createSlice } from '@reduxjs/toolkit';

// Check if user info exists in localStorage
const savedUser = JSON.parse(localStorage.getItem('skymart_user'));

const initialState = {
  user: savedUser || { name: 'Sanket', email: 'sanket@example.com' }, // Default initial state
  isAuthenticated: !!savedUser,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem('skymart_user', JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem('skymart_user');
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;