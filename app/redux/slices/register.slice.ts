/* eslint-disable @typescript-eslint/no-unused-vars */
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {IAuthState} from '../../@types/auth';
import { registryAPI } from '../sagas/requests/auth.requests';

const initialState = {
  isLoading: false,
  error: null,
//   user: null,
  refresh: 0,
  token: '',
};

export const handleRegistry = createAsyncThunk(
  "registry/handleRegistry",
  async ({ nom, prenom, imageProfile, email, password,preferences }: {nom: string, prenom: string, imageProfile: string, email: string, password: string,preferences:string[] }, thunkApi) => {
    const response = await registryAPI({nom,prenom,imageProfile,email, password,preferences});
    console.log("data from slice",response.data);
    
    return response.data;
  }
);

const registrySlice = createSlice({
  name: 'registry',
  initialState,
  reducers: {
    registryRequest(state, action) {
      state.isLoading = true;
    //   state.user = null;
      state.error = null;
    },
    registrySuccess(state, action) {
      state.isLoading = false;
    //   state.user = action.payload.user;
      state.error = null;
      state.token = action.payload.token;
    },
    registryFailure(state, action) {
      state.isLoading = false;
    //   state.user = null;
      state.error = action.payload;
      state.token = '';
    },
  },
});

export const {registryRequest, registrySuccess, registryFailure} = registrySlice.actions;

export default registrySlice.reducer;
