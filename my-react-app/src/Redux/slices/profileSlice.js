import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  doctorProfile:[],
};

export const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
   setDoctorProfile: (state, action) => {
      state.doctorProfile.push(action.payload)
    },
    removeDoctorProfile: (state) => {
      state.doctorProfile = [];
    }
  },
})

// Action creators are generated for each case reducer function
export const { setDoctorProfile, removeDoctorProfile } = profileSlice.actions;

export default profileSlice.reducer;