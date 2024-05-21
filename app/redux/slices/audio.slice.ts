/* eslint-disable @typescript-eslint/no-unused-vars */
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {IAuthState} from '../../@types/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { convertireTextVersAudioAPI, recupererAudioAPI } from '../sagas/requests/expos.requests';

const initialState = {
  isLoading: false,
  error: null,
  urlAudio: null,
  convertedAudio: null,
 
};

export const recupererAudio= createAsyncThunk(
  "audioexpo/recupererAudio",
  async ({ visitorId }: { visitorId: string}, thunkApi) => {
    try {
      const response = await recupererAudioAPI(visitorId);
      console.log("data audio from slice ",response.data);
      
      return response.data;
    } catch (error) {
      throw error;
    }
  }
);


export const convertireTextVersAudioEtStoker = createAsyncThunk(
    "audioexpo/convertireTextVersAudioEtStoker",
    async ({ visitorId,lang, text }: { visitorId: string,lang:string, text: string }, thunkApi) => {
      try {
        const response = await convertireTextVersAudioAPI(visitorId,lang,text);
        console.log("Audio converted successfully:", response.data);
        console.log("response from slice creer audio",response.data);
        
        return response.data;
      } catch (error) {
        throw error;
      }
    }
  );
  

const audioSlice = createSlice({
  name: 'audioexpo',
  initialState,
  reducers: {
    recupererAudioRequest(state, action) {
      state.isLoading = true;
      state.urlAudio = null;
      state.error = null;
    },
    recupererAudioSuccess(state, action) {
      state.isLoading = false;
      state.urlAudio = action.payload;
    },
    recupererAudioFailure(state, action) {
      state.isLoading = false;
      state.urlAudio = null;
      state.error = action.payload;
    },

    convertireTextVersAudioEtStokerRequest(state, action) {
        state.isLoading = true;
        state.convertedAudio = null;
        state.error = null;
      },
      convertireTextVersAudioEtStokerSuccess(state, action) {
        state.isLoading = false;
        state.convertedAudio = action.payload;
      },
      convertireTextVersAudioEtStokerFailure(state, action) {
        state.isLoading = false;
        state.convertedAudio = null;
        state.error = action.payload;
      },
  },
  extraReducers: (builder) => {
    builder.addCase(recupererAudio.fulfilled, (state, action) => {
      state.isLoading = false;
      state.urlAudio = action.payload;
      state.error = null;
    });


    builder.addCase(convertireTextVersAudioEtStoker.fulfilled, (state, action) => {
        state.isLoading = false;
        state.convertedAudio = action.payload;
        state.error = null;
      });
  },
});


export const { recupererAudioRequest, recupererAudioSuccess,
  recupererAudioFailure,
  convertireTextVersAudioEtStokerRequest,   convertireTextVersAudioEtStokerSuccess, convertireTextVersAudioEtStokerFailure } = audioSlice.actions;

export default audioSlice.reducer;