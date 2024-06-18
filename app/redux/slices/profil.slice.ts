/* eslint-disable @typescript-eslint/no-unused-vars */
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {IAuthState} from '../../@types/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getExpos } from '../sagas/requests/expos.requests';
import { changerPasswordAPI, getUserByID, modifierProfileAPI, supprimerProfileAPI, uploadImageAPI } from '../sagas/requests/auth.requests';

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

export const handleChangerPassword = createAsyncThunk(
  'auth/handleChangerPassword',
  async ({ email, oldPassword, newPassword, confirmPassword }: { email: string; oldPassword: string; newPassword: string; confirmPassword: string }, thunkApi) => {
    try {
      const response = await changerPasswordAPI(email, oldPassword, newPassword, confirmPassword);
      console.log("data from slice",response.data);
      return response.data;
    } catch (error:any) {
      return thunkApi.rejectWithValue(error.message);
    }
  }
);



export const handleModifierProfile = createAsyncThunk(
  'auth/handleModifierProfile',
  async ({ id, nom, prenom, email,imageProfile }: { id: string; nom: string; prenom: string; email: string,imageProfile:any }, thunkApi) => {
  try {
    const response = await modifierProfileAPI(id, nom, prenom, email,imageProfile);
    console.log("data from slice",response.data);
    return response.data;
  } catch (error:any) {
    return thunkApi.rejectWithValue(error.message);
  }
});



export const handleSupprimerProfile = createAsyncThunk(
  'auth/handleSupprimerProfile',
  async (id :string, thunkApi) => {
    try {
      const response = await supprimerProfileAPI(id);
      console.log("data from slice",response.data);
      return response.data;
    } catch (error:any) {
      return thunkApi.rejectWithValue(error.message);
    }
  }
);



export const handleUploadImage = createAsyncThunk(
  'auth/handleUploadImage',
  async ( file :any, thunkApi) => {
    try {
      const response = await uploadImageAPI(file);
      console.log("data from slice",response.data);
      return response.data;
    } catch (error:any) {
      return thunkApi.rejectWithValue(error.message);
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
    changerPasswordRequest(state, action) {
      state.isLoading = true;
      state.user = null;
      state.error = null;
    },
    changerPasswordSuccess(state, action) {
      state.isLoading = false;
      state.user = action.payload.user;
      state.error = null;
    },
    changerPasswordFailure(state, action) {
      state.isLoading = false;
      state.user = null;
      state.error = action.payload;
    },

    modifierProfileRequest(state, action) {
      state.isLoading = true;
      state.user = null;
      state.error = null;
    },
    modifierProfileSuccess(state, action) {
      state.isLoading = false;
      state.user = action.payload.user;
      state.error = null;
    },
    modifierProfileFailure(state, action) {
      state.isLoading = false;
      state.user = null;
      state.error = action.payload;
    },

    supprimerProfileRequest(state, action) {
      state.isLoading = true;
      state.user = null;
      state.error = null;
    },
    supprimerProfileSuccess(state, action) {
      state.isLoading = false;
      state.user = action.payload.user;
      state.error = null;
    },
    supprimerProfileFailure(state, action) {
      state.isLoading = false;
      state.user = null;
      state.error = action.payload;
    },

    uploadImageRequest(state, action) {
      state.isLoading = true;
      state.user = null;
      state.error = null;
    },
    uploadImageSuccess(state, action) {
      state.isLoading = false;
      state.user = action.payload.user;
      state.error = null;

    },
    uploadImageFailure(state, action) {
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

   
    builder.addCase(handleChangerPassword.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload;
      state.error = null;
    });
    builder.addCase(handleModifierProfile.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload;
      state.error = null;
    });
    builder.addCase(handleSupprimerProfile.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload;
      state.error = null;
    });

    builder.addCase(handleUploadImage.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload;
      state.error = null;
    });
  },
});


export const { getUserRequest, getUserSuccess, getUserFailure,
  changerPasswordFailure,
  changerPasswordSuccess,
  changerPasswordRequest,

  modifierProfileRequest,
  modifierProfileSuccess,
  modifierProfileFailure,

  supprimerProfileRequest,
  supprimerProfileSuccess,
  supprimerProfileFailure,

  uploadImageRequest,
  uploadImageSuccess,
  uploadImageFailure,
 } = profilSlice.actions;

export default profilSlice.reducer;