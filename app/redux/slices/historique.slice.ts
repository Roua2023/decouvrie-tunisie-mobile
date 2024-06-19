import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import { recupererHistoriqueVisites, scoreLIEUAPI } from '../sagas/requests/historique.requests';

const initialState = {
  isLoading: false,
  error: null,
  historiques: null, 
  refresh: 0,
  score:null,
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
//score
export const handleScoreLieu = createAsyncThunk(
  'historique/handleScoreLieu',
  async (id :string, thunkApi) => {
    try {
      const response = await scoreLIEUAPI(id);
      console.log("data from slice score----------------",response.data);
      return response.data;
    } catch (error:any) {
      return thunkApi.rejectWithValue(error.message);
    }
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

    //score
    scoreLieuRequest(state, action) {
      state.isLoading = true;
      state.score = null;
      state.error = null;
    },
    scoreLieuSuccess(state, action) {
      state.isLoading = false;
      state.score = action.payload.score;
      state.error = null;
    },
    scoreLieuFailure(state, action) {
      state.isLoading = false;
      state.score = null;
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
      builder.addCase(handleScoreLieu.fulfilled, (state, action) => {
        state.isLoading = false;
        state.score = action.payload.score;
        state.error = null;
      });
  },
});

export const { 
 
    recupererHistoriqueRequest, 
    recupererHistoriqueSuccess, 
    recupererHistoriqueFailure ,
    scoreLieuRequest,
  scoreLieuSuccess,
  scoreLieuFailure,
} = historiqueSlice.actions;

export default historiqueSlice.reducer;