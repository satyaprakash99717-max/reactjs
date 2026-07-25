import { configureStore } from '@reduxjs/toolkit'
import profileReducer from './slices/profileSlice'


export const Profile = configureStore({
  reducer: {
    profile: profileReducer,
  },
})