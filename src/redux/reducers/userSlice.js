// src/store/userSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userData: {},
  isLoggedIn: false,
  isProfileCreate: false,

};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserData: (state, action) => {
      state.userData = action.payload;
    },

    setLoggedIn: (state, action) => {
      state.isLoggedIn = action.payload;
    },

    setProfile: (state, action) => {
      state.isProfileCreate = action.payload;
    },

    logout: (state) => {
      state.userData = {};
      state.isLoggedIn = false,
      state.isProfileCreate = false
    },
  },
});

export const { setUserData, setLoggedIn, setProfile, logout } = userSlice.actions;
export default userSlice.reducer;
