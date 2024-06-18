/* eslint-disable @typescript-eslint/no-unused-vars */
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {IAuthState} from '../../@types/auth';
import { loginAPI } from '../sagas/requests/auth.requests';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { envoyerNotifAPI } from '../sagas/requests/notification.requests';

const initialState= {
  isLoading: false,
  error: null,
  result: null,
  refresh: 0,
 
  
};

export const EnvoyerNotification = createAsyncThunk(
  "notif/EnvoyerNotification",
  async ({ token, title,body }: { token: string, title: string,body:string }, thunkApi) => {
    const response = await envoyerNotifAPI({ token, title,body });
    console.log("data from slice",response.data);
    
    return response.data;
  }
);


const Notifslice = createSlice({
  name: 'notif',
  initialState,
  reducers: {


  
    envoyerNotifRequest(state, action) {
      state.isLoading = true;
      state.result = null;
      state.error = null;
    },
    envoyerNotifSuccess(state, action) {
      state.isLoading = false;
      state.result = action.payload.id;
      console.log("payload",action.payload);
      console.log("payload id",action.payload.id);
      
      state.error = null;
    
      
    },
    envoyerNotifFailure(state, action) {
      state.isLoading = false;
      state.result = null;
      state.error = action.payload;
    },
  },
});

export const { envoyerNotifRequest, envoyerNotifSuccess, envoyerNotifFailure } = Notifslice.actions;

export default Notifslice.reducer;