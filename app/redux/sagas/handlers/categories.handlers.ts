/* eslint-disable @typescript-eslint/no-unused-vars */
//export function* handleLogin(action: any): Generator<any, any, any> {}
import { put, call } from 'redux-saga/effects';


import { recupererCategoriesAPI } from '../requests/categorie.requests';
import { recupererListeCategoriesFailure, recupererListeCategoriesSuccess } from '../../slices/categorie.slice';

//recuperer les categories des lieux
export function* handleCategories(action: any): Generator<any, any, any> {
  try {
    const response = yield call(recupererCategoriesAPI);
    if (response.ok) {
    
      yield put( recupererListeCategoriesSuccess(response.data)); 
      console.log("from handler",response.data);
      
      
    } else {
      yield put(recupererListeCategoriesFailure('Échec de la connexion')); // Gérez l'échec de la connexion
    }
  } catch (error:any) {
    yield put(recupererListeCategoriesFailure(error.message)); // Gérez les erreurs de requête
  }
}




