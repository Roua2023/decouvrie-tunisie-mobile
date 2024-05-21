/* eslint-disable @typescript-eslint/no-unused-vars */
import { put, call } from 'redux-saga/effects';
import { recupererHistoriqueVisites } from '../requests/historique.requests';
import { recupererHistoriqueFailure, recupererHistoriqueSuccess } from '../../slices/historique.slice';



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

