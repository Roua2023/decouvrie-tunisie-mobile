/* eslint-disable @typescript-eslint/no-unused-vars */
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {IAuthState} from '../../@types/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getExpos, getExposParCode } from '../sagas/requests/expos.requests';

const initialState = {
  isLoading: false,
  error: null,
  exposParCode: null,
 
};

export const recupererExpositionParCode = createAsyncThunk(
  "expoCode/recupererExpositionParCode",
  async (code: string, thunkApi) => {
    try {
      const response = await getExposParCode(code);
      console.log("heyy expo par code slice",response.data);
      
      return response.data;
    } catch (error) {
      throw error;
    }
  }
);


const expoCodeSlice = createSlice({
  name: 'expoCode',
  initialState,
  reducers: {
    recupererExpositionParCodeRequest(state, action) {
      state.isLoading = true;
      state.exposParCode = null;
      state.error = null;
    },
    recupererExpositionParCodeSuccess(state, action) {
      state.isLoading = false;
      state.exposParCode = action.payload;
    },
    recupererExpositionParCodeFailure(state, action) {
      state.isLoading = false;
      state.exposParCode = null;
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(recupererExpositionParCode.fulfilled, (state, action) => {
      state.isLoading = false;
      state.exposParCode = action.payload;
      state.error = null;
    });
  },
});


export const { recupererExpositionParCodeRequest, recupererExpositionParCodeSuccess, recupererExpositionParCodeFailure } = expoCodeSlice.actions;

export default expoCodeSlice.reducer;