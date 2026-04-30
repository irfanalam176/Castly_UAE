import { createSlice } from "@reduxjs/toolkit";

const configSlice = createSlice({
  name: 'config',
  initialState: {
  platformFeePercent: 0,
  maintenanceMode: false,
  minimumWithdrawalAed: 0
  },
  reducers:{
    setConfig: (state, action) => {
      const { platformFeePercent, maintenanceMode, minimumWithdrawalAed } = action.payload;
      state.platformFeePercent = platformFeePercent ?? state.platformFeePercent;
      state.maintenanceMode = maintenanceMode ?? state.maintenanceMode;
      state.minimumWithdrawalAed = minimumWithdrawalAed ?? state.minimumWithdrawalAed;
    }
  }
 
});

export const { setConfig } = configSlice.actions;
export default configSlice.reducer;