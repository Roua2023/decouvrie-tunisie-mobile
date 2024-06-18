import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import { getHoraireByLieuIdAPI } from '../sagas/requests/horaireByIdLieu.requests';

const initialState = {
  isLoading: false,
  error: null,
  horaires: null,
  refresh: 0,
};


export const handleHoraireByLieuId = createAsyncThunk(
  "horaireByLieuId/handleHoraireByLieuId",
  async (lieuId:any, thunkApi) => {
    try {
        const response:any = await getHoraireByLieuIdAPI(lieuId); // Utiliser les données déstructurées pour appeler la fonction API
        console.log("data from slice  : ", response.data,lieuId);
        return response.data;
    } catch (error) {
      // Gérer les erreurs ici, par exemple, en les rejetant pour les traiter dans le bloc catch
      throw new Error("Une erreur s'est produite lors de la récupération des horaire by lieu Id.");
    }
  }
);


const horaireByLieuIdSlice = createSlice({
  name: 'horaireByLieuId',
  initialState,
  reducers: {
    horaireByLieuIdRequest(state, action) {
      state.isLoading = true;
      state.horaires = null;
      state.error = null;
    },
    horaireByLieuIdSuccess(state, action) {
      state.isLoading = false;
      state.horaires = action.payload;
      state.error = null;
    },
    horaireByLieuIdFailure(state, action) {
      state.isLoading = false;
      state.horaires = null;
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(handleHoraireByLieuId.fulfilled, (state, action) => {
      state.isLoading = false;
      state.horaires = action.payload;
      state.error = null;
    });
  },
});


export const {horaireByLieuIdRequest, horaireByLieuIdSuccess, horaireByLieuIdFailure} = horaireByLieuIdSlice.actions;

export default horaireByLieuIdSlice.reducer;

