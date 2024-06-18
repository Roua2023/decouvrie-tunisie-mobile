import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import { getCategorieLieuByIdAPI, recupererCategoriesAPI } from '../sagas/requests/categorie.requests';

const initialState = {
  isLoading: false,
  error: null,
  categories: null, 
  refresh: 0,
  categorieLieu:null,
};


//recuperer les categories
export const recupererListeCategories = createAsyncThunk(
  "categorie/recupererListeCategories",
  async ( thunkApi) => {
    const response = await recupererCategoriesAPI() ;
    console.log("data categoriesss from slice",response.data);
   
    return response.data;
  }
);

export const handleCategireLieuById = createAsyncThunk(
  "categorieLieuById/handleCategireLieuById",
  async (categorieId:any, thunkApi) => {
    try {
        const response:any = await getCategorieLieuByIdAPI(categorieId); // Utiliser les données déstructurées pour appeler la fonction API
        console.log("data from slice  : ", response.data);
        return response.data;
    } catch (error) {
      // Gérer les erreurs ici, par exemple, en les rejetant pour les traiter dans le bloc catch
      throw new Error("Une erreur s'est produite lors de la récupération des categorie lieu by id.");
    }
  }
);

const categorieSlice = createSlice({
  name: 'categorie',
  initialState,
  reducers: {
   
    recupererListeCategoriesRequest(state, action) {
      state.isLoading = true;
      state.categories = null;
      state.error = null;
    },
    recupererListeCategoriesSuccess(state, action) {
      state.isLoading = false;
      state.categories = action.payload;
      state.error = null;
    },
    recupererListeCategoriesFailure(state, action) {
      state.isLoading = false;
      state.categories = null;
      state.error = action.payload;
    },
    categorieLieuByIdRequest(state, action) {
      state.isLoading = true;
      state.categorieLieu = null;
      state.error = null;
    },
    categorieLieuByIdSuccess(state, action) {
      state.isLoading = false;
      state.categorieLieu = action.payload;
      state.error = null;
    },
    categorieLieuByIdFailure(state, action) {
      state.isLoading = false;
      state.categorieLieu = null;
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
    
      .addCase(recupererListeCategories.fulfilled, (state, action) => {
        state.isLoading = false;
        state.categories = action.payload;
        state.error = null;
      });
      builder.addCase(handleCategireLieuById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.categorieLieu = action.payload;
        state.error = null;
      });
  },
});

export const { 
 
    recupererListeCategoriesRequest, 
  recupererListeCategoriesSuccess, 
  recupererListeCategoriesFailure ,
  categorieLieuByIdRequest, categorieLieuByIdSuccess, categorieLieuByIdFailure

} = categorieSlice.actions;

export default categorieSlice.reducer;