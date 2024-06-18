/* eslint-disable @typescript-eslint/no-unused-vars */
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {IAuthState} from '../../@types/auth';
import { envoyerOtpAPI, forgetPasswordAPI, loginAPI, verifierOtpAPI } from '../sagas/requests/auth.requests';
import AsyncStorage from '@react-native-async-storage/async-storage';

const initialState: IAuthState = {
  isLoading: false,
  error: null,
  userId: null,
 user:null,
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



export const handleEnvoyerOtp = createAsyncThunk(
  "auth/handleEnvoyerOtp",
  async (to: string, thunkApi) => {
    const response = await envoyerOtpAPI(to);
    console.log("data from slice",response.data);
    return response.data;
  }
);

export const handleVerifierOtp = createAsyncThunk(
  'auth/handleVerifierOtp',
  async ({ email, otp }: { email: string, otp: any }, thunkApi) => {
    try {
      const response = await verifierOtpAPI(email, otp);
      console.log("data from slice",response.data);
      return response.data;
    } catch (error: any) {
      return thunkApi.rejectWithValue(error.message);
    }
  }
);

export const handleForgetPassword = createAsyncThunk(
  'auth/handleForgetPassword',
  async ({ email, newPassword, confirmPassword }: { email: string; newPassword: string; confirmPassword: string }, thunkApi) => {
    try {
      const response = await forgetPasswordAPI(email, newPassword, confirmPassword);
      console.log("data from slice",response.data);
      return response.data;
    } catch (error:any) {
      return thunkApi.rejectWithValue(error.message);
    }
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


    envoyerOtpRequest(state, action) {
      state.isLoading = true;
      state.user = null;
      state.error = null;
    },
    envoyerOtpSuccess(state, action) {
      state.isLoading = false;
      state.user = action.payload.user;
      state.error = null;
    },
    envoyerOtpFailure(state, action) {
      state.isLoading = false;
      state.user = null;
      state.error = action.payload;
    },

    verifierOtpRequest(state, action) {
      state.isLoading = true;
      state.user = null;
      state.error = null;
    },
    verifierOtpSuccess(state, action) {
      state.isLoading = false;
      state.user = action.payload.user;
      state.error = null;
    },
    verifierOtpFailure(state, action) {
      state.isLoading = false;
      state.user = null;
      state.error = action.payload;
    },

    forgetPasswordRequest(state, action) {
      state.isLoading = true;
      state.user = null;
      state.error = null;
    },
    forgetPasswordSuccess(state, action) {
      state.isLoading = false;
      state.user = action.payload.user;
      state.error = null;
    },
    forgetPasswordFailure(state, action) {
      state.isLoading = false;
      state.user = null;
      state.error = action.payload;
      state.token = '';
    },
  },


  extraReducers: (builder) => {
    builder.addCase(handleEnvoyerOtp.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload;
      state.error = null;
    });
    builder.addCase(handleVerifierOtp.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload;
      state.error = null;
    });
    builder.addCase(handleForgetPassword.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload;
      state.error = null;
    });},
});




export const { loginRequest, loginSuccess, loginFailure ,
  envoyerOtpFailure,
  envoyerOtpSuccess,
  envoyerOtpRequest ,

  verifierOtpFailure,
  verifierOtpSuccess,
  verifierOtpRequest,

  forgetPasswordFailure,
  forgetPasswordSuccess,
  forgetPasswordRequest,

} = slice.actions;

export default slice.reducer;