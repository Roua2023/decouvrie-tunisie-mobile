/* eslint-disable @typescript-eslint/no-unused-vars */
import { put, call } from 'redux-saga/effects';
import { recupererHistoriqueVisites, scoreLIEUAPI } from '../requests/historique.requests';
import { recupererHistoriqueFailure, recupererHistoriqueSuccess, scoreLieuFailure, scoreLieuSuccess } from '../../slices/historique.slice';



  //
  export function* handleHistoriqueVisites(action: any): Generator<any, any, any> {
    try {
      const visiteurId = action.payload.visiteurId; 
      const response = yield call(recupererHistoriqueVisites, visiteurId);
      if (response.ok) {
        const historiques = response.data; 
        yield put(recupererHistoriqueSuccess(historiques)); // Envoyer les données  récupérées à Redux
      } else {
        yield put(recupererHistoriqueFailure('Échec de la récupération des informations ')); 
      }
    } catch (error:any) {
      yield put(recupererHistoriqueFailure(error.message)); // Gérer les erreurs
    }
  }


// Generator function to handle the scoreLieu action
export function* handleScoreLieu(action: any): Generator<any, any, any> {
  try {
    // Call the API with the provided id
    const response = yield call(scoreLIEUAPI, action.payload.id);

    // Check the response status
    if (response.status === 200) {
      // Dispatch success action with response data
      yield put(scoreLieuSuccess(response.data));
      // Dispatch other actions if necessary
    } else {
      // Dispatch failure action with a custom error message
      yield put(scoreLieuFailure('Échec de la modification de score'));
    }
  } catch (error: any) {
    // Handle errors by dispatching a failure action with the error message
    yield put(scoreLieuFailure(error.message));
  }
}