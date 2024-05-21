/* eslint-disable @typescript-eslint/no-unused-vars */
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {IAuthState} from '../../@types/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getExpos } from '../sagas/requests/expos.requests';
import { getUserByID } from '../sagas/requests/auth.requests';

const initialState = {
  isLoading: false,
  error: null,
  user: null,
 
};

export const getUserById = createAsyncThunk(
  "profil/getUserById",
  async (userID: string, thunkApi) => {
    try {
      const response = await getUserByID(userID);
      console.log("heyy user slice",response.data);
      
      return response.data;
    } catch (error) {
      throw error;
    }
  }
);


const profilSlice = createSlice({
  name: 'profil',
  initialState,
  reducers: {
    getUserRequest(state, action) {
      state.isLoading = true;
      state.user = null;
      state.error = null;
    },
    getUserSuccess(state, action) {
      state.isLoading = false;
      state.user = action.payload;
    },
    getUserFailure(state, action) {
      state.isLoading = false;
      state.user = null;
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getUserById.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload;
      console.log(action.payload);
      
      state.error = null;
    });
  },
});


export const { getUserRequest, getUserSuccess, getUserFailure } = profilSlice.actions;

export default profilSlice.reducer;