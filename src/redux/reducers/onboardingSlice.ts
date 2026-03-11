import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface OnboardingState {
  // Step 1 — CreateAccount
  fullName: string;
  email: string;
  phone: string;
  countryCode: string;
  password: string;

  // Step 2 — Talent
  talentId: number | null;

  // Step 3 — YourStory
  location: string;
  bio: string;
  specialty: string | null;

  // Step 4 — Measurements
  height: string;
  weight: string;
  bust: string;
  waist: string;
  hips: string;
  shoeSize: string;
  clothingSize: string | null;

  // Step 5 — Availability
  availableDays: string[];
  shootDuration: string | null;
  noticeRequired: string | null;

  // Step 6 — Portfolio
  profileUri: string | null;
  portfolioImages: string[];

  // Step 7 — Verify
  referralCode: string;
  idVerified: boolean;
  termsAgreed: boolean;
}

const initialState: OnboardingState = {
  fullName: '',
  email: '',
  phone: '',
  countryCode: '+1',
  password: '',
  talentId: null,
  location: '',
  bio: '',
  specialty: null,
  height: '',
  weight: '',
  bust: '',
  waist: '',
  hips: '',
  shoeSize: '',
  clothingSize: null,
  availableDays: [],
  shootDuration: null,
  noticeRequired: null,
  profileUri: null,
  portfolioImages: [],
  referralCode: '',
  idVerified: false,
  termsAgreed: false,
};

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    setField: (state, action: PayloadAction<Partial<OnboardingState>>) => {
      return { ...state, ...action.payload };
    },
    toggleDay: (state, action: PayloadAction<string>) => {
      const day = action.payload;
      state.availableDays = state.availableDays.includes(day)
        ? state.availableDays.filter(d => d !== day)
        : [...state.availableDays, day];
    },
    resetOnboarding: () => initialState,
  },
});

export const { setField, toggleDay, resetOnboarding } = onboardingSlice.actions;
export default onboardingSlice.reducer;
