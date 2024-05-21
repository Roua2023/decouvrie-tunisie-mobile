import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import { getLieuxRecomm, lieuProximityAPI, recupererListeLieuxAPI } from '../sagas/requests/lieu.requests';

const initialState = {
  isLoading: false,
  error: null,
  lieux: null,
  refresh: 0,
  touslieux:null,
};

// interface RectangleData {
//     bottomRight: {
//       latitude: number;
//       longitude: number;
//     };
//     topLeft: {
//       latitude: number;
//       longitude: number;
//     };
//   }

export const handleLieuProximity = createAsyncThunk(
  "lieuProximity/handleLieuProximity",
  async ({topLeft, bottomRight }: {  topLeft: { latitude: number; longitude: number };bottomRight: { latitude: number; longitude: number }; }, thunkApi) => {
    try {
      const response = await lieuProximityAPI({ bottomRight, topLeft }); // Utiliser les données déstructurées pour appeler la fonction API
      console.log("data from slice  : ", response.data);
      return response.data;
    } catch (error) {
      // Gérer les erreurs ici, par exemple, en les rejetant pour les traiter dans le bloc catch
      throw new Error("Une erreur s'est produite lors de la récupération des lieux à proximité.");
    }
  }
);



//recuperer les lieux
export const recupererListeLieux = createAsyncThunk(
  "lieuProximity/recupererListeLieux",
  async ( thunkApi) => {
    const response = await recupererListeLieuxAPI() ;
    console.log("data lieux from slice",response.data);
    return response.data;
  }
);

const lieuProximitySlice = createSlice({
  name: 'lieuProximity',
  initialState,
  reducers: {
    //les lieux a proximité
    lieuProximityRequest(state, action) {
      state.isLoading = true;
      state.lieux = null;
      state.error = null;
    },
    lieuProximitySuccess(state, action) {
      state.isLoading = false;
      state.lieux = action.payload;
      state.error = null;
    },
    lieuProximityFailure(state, action) {
      state.isLoading = false;
      state.lieux = null;
      state.error = action.payload;
    },

    //tous les lieux
    recupererListeLieuxRequest(state, action) {
      state.isLoading = true;
      state.touslieux = null;
      state.error = null;
    },
    recupererListeLieuxSuccess(state, action) {
      state.isLoading = false;
      state.touslieux = action.payload;
      state.error = null;
    },
    recupererListeLieuxFailure(state, action) {
      state.isLoading = false;
      state.touslieux = null;
      state.error = action.payload;
    },



  },
  extraReducers: (builder) => {
    builder.addCase(handleLieuProximity.fulfilled, (state, action) => {
      state.isLoading = false;
      state.lieux = action.payload;
      state.error = null;
    });

    builder.addCase(recupererListeLieux.fulfilled, (state, action) => {
      state.isLoading = false;
      state.touslieux = action.payload;
      state.error = null;
    });
  },
});


export const {
  lieuProximityRequest,
   lieuProximitySuccess,
   lieuProximityFailure,
   recupererListeLieuxSuccess,
   recupererListeLieuxFailure,
   recupererListeLieuxRequest

  } = lieuProximitySlice.actions;

export default lieuProximitySlice.reducer;