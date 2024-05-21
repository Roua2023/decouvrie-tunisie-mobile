import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import { recupererCategoriesAPI } from '../sagas/requests/categorie.requests';

const initialState = {
  isLoading: false,
  error: null,
  categories: null, 
  refresh: 0,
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
  },
  extraReducers: (builder) => {
    builder
    
      .addCase(recupererListeCategories.fulfilled, (state, action) => {
        state.isLoading = false;
        state.categories = action.payload;
        state.error = null;
      });
  },
});

export const { 
 
    recupererListeCategoriesRequest, 
  recupererListeCategoriesSuccess, 
  recupererListeCategoriesFailure 
} = categorieSlice.actions;

export default categorieSlice.reducer;