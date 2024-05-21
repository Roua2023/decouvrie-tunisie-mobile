/* eslint-disable @typescript-eslint/no-unused-vars */
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {IAuthState} from '../../@types/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getExpos } from '../sagas/requests/expos.requests';

const initialState = {
  isLoading: false,
  error: null,
  expos: null,
 
};

export const getExposByidsBeacons = createAsyncThunk(
  "expo/getExposByidsBeacons",
  async (ids: string[], thunkApi) => {
    const response = await getExpos(ids) ;
    console.log("data from slice",response.data);
   
    return response.data;
  }
);


const expoSlice = createSlice({
  name: 'expo',
  initialState,
  reducers: {
    getListExposRequest(state, action) {
      state.isLoading = true;
      state.expos = null;
      state.error = null;
    },
    getListExposSuccess(state, action) {
      state.isLoading = false;
      state.expos = action.payload;
    },
    getListExposFailure(state, action) {
      state.isLoading = false;
      state.expos = null;
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getExposByidsBeacons.fulfilled, (state, action) => {
      state.isLoading = false;
      state.expos = action.payload;
      state.error = null;
    });
  },
});


export const { getListExposRequest, getListExposSuccess, getListExposFailure } = expoSlice.actions;

export default expoSlice.reducer;