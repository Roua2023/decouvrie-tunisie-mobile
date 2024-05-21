import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import { getLieuxRecomm, lieuProximityAPI } from '../sagas/requests/lieu.requests';

const initialState = {
  isLoading: false,
  error: null,
  lieuxRecommandes: null, 
  refresh: 0,
};


//recuperer les lieux recommandés
export const recupererLieuxParPreference = createAsyncThunk(
  "lieuProximity/recupererLieuxParPreference",
  async (visiteurId: string, thunkApi) => {
    const response = await getLieuxRecomm(visiteurId) ;
    console.log("data from slice",response.data);
   
    return response.data;
  }
);

const lieuRecomSlice = createSlice({
  name: 'lieuxRec',
  initialState,
  reducers: {
   
    recupererLieuxParPreferenceRequest(state, action) {
      state.isLoading = true;
      state.lieuxRecommandes = null;
      state.error = null;
    },
    recupererLieuxParPreferenceSuccess(state, action) {
      state.isLoading = false;
      state.lieuxRecommandes = action.payload;
      state.error = null;
    },
    recupererLieuxParPreferenceFailure(state, action) {
      state.isLoading = false;
      state.lieuxRecommandes = null;
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
    
      .addCase(recupererLieuxParPreference.fulfilled, (state, action) => {
        state.isLoading = false;
        state.lieuxRecommandes = action.payload;
        state.error = null;
      });
  },
});

export const { 
 
  recupererLieuxParPreferenceRequest, 
  recupererLieuxParPreferenceSuccess, 
  recupererLieuxParPreferenceFailure 
} = lieuRecomSlice.actions;

export default lieuRecomSlice.reducer;