/* eslint-disable @typescript-eslint/no-unused-vars */
import { put, call } from 'redux-saga/effects';
import { getHoraireByLieuIdAPI } from '../requests/horaireByIdLieu.requests';
import { horaireByLieuIdFailure, horaireByLieuIdSuccess } from '../../slices/horaireByLieuId.slice';

export function* handleHoraireByLieuId(action: any): Generator<any, any, any> {
  try {
    const response = yield call(getHoraireByLieuIdAPI, action.payload.lieuId);
    if (response.ok) {
      // Redux Toolkit gère automatiquement la réussite de l'appel asynchrone
      yield put(horaireByLieuIdSuccess(response.data));

    } else {
      yield put(horaireByLieuIdFailure('Échec de la récupération des données du catégorie lieu'));
    }
  } catch (error:any) {
    yield put(horaireByLieuIdFailure(error.message));
  }
}
