/* eslint-disable @typescript-eslint/no-unused-vars */
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {IAuthState} from '../../@types/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { convertireTextVersAudioAPI, recupererAudioAPI } from '../sagas/requests/expos.requests';
import { convertireTextVersAudioLieuxAPI } from '../sagas/requests/lieu.requests';

const initialState = {
  isLoading: false,
  error: null,
  urlAudio: null,
  convertedAudio: null,
  convertedAudiolieu: null,
};



  //genere l'audio pour l'exposition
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

  //genere l'audio pour le lieu
  export const convertireTextVersAudioEtStokerLieux = createAsyncThunk(
    "audioexpo/convertireTextVersAudioEtStokerLieux",
    async ({ visitorId,lang, text }: { visitorId: string,lang:string, text: string }, thunkApi) => {
      try {
        const response = await convertireTextVersAudioLieuxAPI(visitorId,lang,text);
        console.log("Audio converted successfully:", response.data);
        console.log("response from slice creer audio lieu",response.data);
        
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
//pour exposition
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

      //pour lieu
      convertireTextVersAudioEtStokerLieuxRequest(state, action) {
        state.isLoading = true;
        state.convertedAudiolieu = null;
        state.error = null;
      },
      convertireTextVersAudioEtStokerLieuxSuccess(state, action) {
        state.isLoading = false;
        state.convertedAudiolieu = action.payload;
      },
      convertireTextVersAudioEtStokerLieuxFailure(state, action) {
        state.isLoading = false;
        state.convertedAudiolieu = null;
        state.error = action.payload;
      },
  },
  extraReducers: (builder) => {
   


    builder.addCase(convertireTextVersAudioEtStoker.fulfilled, (state, action) => {
        state.isLoading = false;
        state.convertedAudio = action.payload;
        state.error = null;
      });


  },
});


export const { recupererAudioRequest, recupererAudioSuccess,
  recupererAudioFailure,
  convertireTextVersAudioEtStokerRequest,   
  convertireTextVersAudioEtStokerSuccess, 
  convertireTextVersAudioEtStokerFailure ,
  convertireTextVersAudioEtStokerLieuxRequest,
  convertireTextVersAudioEtStokerLieuxSuccess,
  convertireTextVersAudioEtStokerLieuxFailure


} = audioSlice.actions;

export default audioSlice.reducer;