/* eslint-disable @typescript-eslint/no-unused-vars */
//export function* handleLogin(action: any): Generator<any, any, any> {}
import { put, call } from 'redux-saga/effects';


import { getCategorieLieuByIdAPI, recupererCategoriesAPI } from '../requests/categorie.requests';
import { categorieLieuByIdFailure, categorieLieuByIdSuccess, recupererListeCategoriesFailure, recupererListeCategoriesSuccess } from '../../slices/categorie.slice';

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


export function* handleCategorieByLieuId(action: any): Generator<any, any, any> {
  try {
    const response = yield call(getCategorieLieuByIdAPI, action.payload.lieuId);
    if (response.ok) {
      // Traitement des données en cas de succès de la requête
      yield put(categorieLieuByIdSuccess(response.data));
      // Dispatchez ici l'action de navigation vers l'écran approprié si nécessaire
      // Exemple : yield put(NavigationActions.navigate('Home'));
    } else {
      yield put(categorieLieuByIdFailure('Échec de la récupération des données du catégorie lieu'));
    }
  } catch (error:any) {
    yield put(categorieLieuByIdFailure(error.message));
  }
}

