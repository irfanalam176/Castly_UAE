import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
// import { User } from '@react-native-google-signin/google-signin';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ROUTES } from '../../services/routes';
import axios from 'axios';
import { User } from '../types/user';

// export interface Measurements {
//   createdAt: string;
//   dressSize: number;
//   dressSizeUnit: string;
//   height: number;
//   heightUnit: string;
//   id: string;
//   pantsSize: number;
//   pantsSizeUnit: string;
//   shirtTopSize: string;
//   shirtTopSizeUnit: string;
//   shoeSize: number;
//   shoeSizeUnit: string;
//   userId: string;
//   weight: number;
//   weightUnit: string;
// }

// export interface Media {
//   createdAt: string;
//   fileType: string;
//   id: string;
//   type: string;
//   url: string;
//   userId: string;
// }

// export interface Skill {
//   createdAt: string;
//   id: string;
//   skill: string;
//   skillCategory: string;
//   userId: string;
// }

// export interface User {
//   companydescription?: string | null;
//   companyName?: string | null;
//   createdAt: string;
//   dob: string;
//   email: string;
//   gender: string;
//   id: string;
//   imageUrl?: string | null;
//   industry?: string | null;
//   isActive: boolean;
//   location?: string | null;
//   logo?: string | null;
//   measurements?: Measurements;
//   media?: Media[];
//   name: string;
//   nationality: string;
//   phoneNumber?: string | null;
//   provider: string;
//   role: string;
//   skills?: Skill[];
//   step: number;
//   updatedAt: string;
//   userBankAccounts?: any[];
//   userMeasurementsId?: string;
//   websiteUrl?: string | null;
// }

interface UserState {
  userData: User | null;
  isLoggedIn: boolean;
  isProfileCreate: boolean;
  hasCompleteProfile: boolean;
  hasCompletedKyc: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  userData: null,
  isLoggedIn: false,
  isProfileCreate: false,
  hasCompleteProfile: false,
  hasCompletedKyc: false,
  loading: false,
  error: null,
};

// export const fetchUserProfile = createAsyncThunk(
//   'user/fetchUserProfile',
//   async (_, { rejectWithValue }) => {
//     try {
//       const token = await AsyncStorage.getItem('isAuth');
//       // if (!token) return rejectWithValue('No token found');

//       const response = await axios.get(`${ROUTES.BASE_URL}${ROUTES.portfolio}`, {
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`,
//         },
//       });

//       return response.data.data;
//     } catch (error: any) {
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserData: (state, action: PayloadAction<User>) => {
      state.userData = action.payload;
      // state.hasCompleteProfile = (action.payload.userBankAccounts?.length ?? 0) > 0;
      // state.hasCompleteProfile = !!(action.payload?.name && action.payload?.dob);
    },

    setCompleteProfile: (state, action: PayloadAction<boolean>) => {
      state.hasCompleteProfile = action.payload;
      // state.hasCompleteProfile = (action.payload.userBankAccounts?.length ?? 0) > 0;
      // state.hasCompleteProfile = !!(action.payload?.name && action.payload?.dob);
    },
    setCompleteVerification: (state, action: PayloadAction<boolean>) => {
      console.log(action.payload);
      
      state.hasCompletedKyc = action.payload;
      
    },

    setLoggedIn: (state, action: PayloadAction<boolean>) => {
      state.isLoggedIn = action.payload;
    },

    setProfile: (state, action: PayloadAction<boolean>) => {
      state.isProfileCreate = action.payload;
    },

    logout: (state) => {
      state.userData = null;
      state.isLoggedIn = false;

      console.log(state.isLoggedIn,"==-==");
      
      state.isProfileCreate = false;
      state.hasCompleteProfile = false;
      state.hasCompletedKyc=false;
      AsyncStorage.removeItem('isAuth');
    },
  },
  // extraReducers: (builder) => {
  //   builder
  //     .addCase(fetchUserProfile.pending, (state) => {
  //       state.loading = true;
  //       state.error = null;
  //     })
  //     .addCase(fetchUserProfile.fulfilled, (state, action: PayloadAction<User>) => {
  //       state.loading = false;
  //       state.userData = action.payload;
  //       state.isLoggedIn = true;
  //       state.hasCompleteProfile = (action.payload.userBankAccounts?.length ?? 0) > 0
  //       // state.isLoggedIn = true;
  //       // state.hasCompleteProfile = !!(action.payload?.name && action.payload?.dob);
  //     })
  //     .addCase(fetchUserProfile.rejected, (state, action) => {
  //       state.loading = false;
  //       state.error = action.payload as string;
  //       // Optional: decide if we should logout on erro
  //       // state.isLoggedIn = false;
  //     });
  // },
});

export const { setUserData, setLoggedIn, setProfile, logout, setCompleteProfile,setCompleteVerification } = userSlice.actions;
export default userSlice.reducer;
