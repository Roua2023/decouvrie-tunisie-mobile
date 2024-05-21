/* eslint-disable @typescript-eslint/no-unused-vars */
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {IAuthState} from '../../@types/auth';
import { loginAPI } from '../sagas/requests/auth.requests';
import AsyncStorage from '@react-native-async-storage/async-storage';

const initialState: IAuthState = {
  isLoading: false,
  error: null,
  userId: null,
  refresh: 0,
 
  token: '',
};

export const handleLogin = createAsyncThunk(
  "auth/handleLogin",
  async ({ email, password }: { email: string, password: string }, thunkApi) => {
    const response = await loginAPI({email, password});
    console.log("data from slice",response.data);
    
    return response.data;
  }
);

export const logout = () => {
  AsyncStorage.removeItem("visiteur");   
  return { type: 'auth/logout' };
};

const slice = createSlice({
  name: 'auth',
  initialState,
  reducers: {


  
    loginRequest(state, action) {
      state.isLoading = true;
      state.userId = null;
      state.error = null;
    },
    loginSuccess(state, action) {
      state.isLoading = false;
      state.userId = action.payload.id;
      console.log("payload",action.payload);
      console.log("payload id",action.payload.id);
      
      state.error = null;
      state.token = action.payload.token;
    
      
    },
    loginFailure(state, action) {
      state.isLoading = false;
      state.userId = null;
      state.error = action.payload;
      state.token = '';
    },
  },
});

export const { loginRequest, loginSuccess, loginFailure } = slice.actions;

export default slice.reducer;