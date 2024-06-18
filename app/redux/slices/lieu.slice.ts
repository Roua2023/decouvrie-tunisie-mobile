import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import { getLieuByIdAPI, getLieuxRecomm, lieuProximityAPI, presenceVisiteurInLieuAPI, recupererListeLieuxAPI } from '../sagas/requests/lieu.requests';

const initialState = {
  isLoading: false,
  error: null,
  isLoadingP: false,
  errorP: null,
  lieux: null,
  refresh: 0,
  touslieux:null,
  lieu:null,
  lieuId:null,
  selectedPlaces: [],
  lieuVisite:null,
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



//recuperer lieu par id
export const handleLieuById = createAsyncThunk(
  "lieuProximity/handleLieuById",
  async (lieuId:any, thunkApi) => {
    try {
        const response:any = await getLieuByIdAPI(lieuId); // Utiliser les données déstructurées pour appeler la fonction API
        console.log("data from slice un lieu de historique  : ", response.data,lieuId);
        return response.data;
    } catch (error) {
      // Gérer les erreurs ici, par exemple, en les rejetant pour les traiter dans le bloc catch
      console.log("data from slice error : ", lieuId);

      throw new Error("Une erreur s'est produite lors de la récupération des lieux à proximité.");
    }
  }
);
//detecter presence dans un lieu
export const handlePresenceVisiteurInLieu = createAsyncThunk(
  "lieuProximity/handlePresenceVisiteurInLieu",
  async ({ lat, lng }: { lat: number; lng: number }) => {
    try {
      console.log("hereeeeee",lat,lng);
      
      const response = await presenceVisiteurInLieuAPI(lat, lng);
      console.log("Données depuis le slice de lieu presence : ", response.data);
      return response.data;
    } catch (error) {
      // Gérer les erreurs ici, par exemple, en les rejetant pour les traiter dans le bloc catch
      throw new Error("Une erreur s'est produite lors de la récupération des présences de visiteurs sur le lieu.");
    }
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
    setSelectedPlaces: (state, action) => {
      state.selectedPlaces = action.payload;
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
    //by id

    lieuByIdRequest(state, action) {
      state.isLoading = true;
      state.lieuId = null;
      state.error = null;
    },
    lieuByIdSuccess(state, action) {
      state.isLoading = false;
      state.lieuId = action.payload;
      state.error = null;
    },
    lieuByIdFailure(state, action) {
      state.isLoading = false;
      state.lieuId = null;
      state.error = action.payload;
    },

//presence
    presenceVisiteurRequest(state, action) {
      state.isLoadingP = true;
      state.lieuVisite = null;
      state.errorP = null;
    },
    presenceVisiteurSuccess(state, action) {
      state.isLoadingP = false;
      state.lieuVisite = action.payload;
      state.errorP = null;
    },
    presenceVisiteurFailure(state, action) {
      state.isLoadingP = false;
      state.lieuVisite = null;
      state.errorP = action.payload;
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

    //by id
    builder.addCase(handleLieuById.fulfilled, (state, action) => {
      state.isLoading = false;
      state.lieuId = action.payload;
      state.error = null;
    });

    //presence dans un lieu
    builder.addCase(handlePresenceVisiteurInLieu.fulfilled, (state, action) => {
      state.isLoadingP = false;
      state.lieuVisite = action.payload;
      state.errorP = null;
    });
  },
});


export const {
  lieuProximityRequest,
   lieuProximitySuccess,
   lieuProximityFailure,
   recupererListeLieuxSuccess,
   recupererListeLieuxFailure,
   recupererListeLieuxRequest,
   lieuByIdRequest, lieuByIdSuccess, lieuByIdFailure,setSelectedPlaces,
   presenceVisiteurRequest, presenceVisiteurSuccess, presenceVisiteurFailure

  } = lieuProximitySlice.actions;

export default lieuProximitySlice.reducer;