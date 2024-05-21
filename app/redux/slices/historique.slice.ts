import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import { getLieuxRecomm, lieuProximityAPI } from '../sagas/requests/lieu.requests';
import { recupererHistoriqueVisites } from '../sagas/requests/historique.requests';

const initialState = {
  isLoading: false,
  error: null,
  historiques: null, 
  refresh: 0,
};


//recuperer les lieux recommandés
export const   recupererHistorique = createAsyncThunk(
  "historique/recupererHistorique",
  async (visiteurId: string, thunkApi) => {
    const response = await recupererHistoriqueVisites(visiteurId) ;
    console.log("data from slice",response.data);
   
    return response.data;
  }
);

const historiqueSlice = createSlice({
  name: 'historique',
  initialState,
  reducers: {
   
    recupererHistoriqueRequest(state, action) {
      state.isLoading = true;
      state.historiques = null;
      state.error = null;
    },
    recupererHistoriqueSuccess(state, action) {
      state.isLoading = false;
      state.historiques = action.payload;
      state.error = null;
    },
    recupererHistoriqueFailure(state, action) {
      state.isLoading = false;
      state.historiques = null;
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
    
      .addCase(recupererHistorique.fulfilled, (state, action) => {
        state.isLoading = false;
        state.historiques = action.payload;
        state.error = null;
      });
  },
});

export const { 
 
    recupererHistoriqueRequest, 
    recupererHistoriqueSuccess, 
    recupererHistoriqueFailure 
} = historiqueSlice.actions;

export default historiqueSlice.reducer;