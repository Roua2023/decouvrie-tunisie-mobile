/* eslint-disable @typescript-eslint/no-unused-vars */
//export function* handleLogin(action: any): Generator<any, any, any> {}
import { put, call } from 'redux-saga/effects';
import { getUserByID, loginAPI, registryAPI } from '../requests/auth.requests';
import { loginSuccess, loginFailure } from '../../slices/auth.slice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getUserFailure, getUserSuccess } from '../../slices/profil.slice';
import { registryFailure, registrySuccess } from '../../slices/register.slice';

// export function* handleLogin(action: any): Generator<any, any, any> {
//   try {
//     const response = yield call(loginAPI, action.payload);
//     // Gérer la réponse réussie ici
//     yield put(loginSuccess(response.data)); // Supposons que la réponse contient les données utilisateur et le token
//   } catch (error:any) {
//     // Gérer l'échec de la requête ici
//     yield put(loginFailure(error.message));
//   }
// }
export function* handleLogin(action: any): Generator<any, any, any> {
  try {
    const response = yield call(loginAPI, action.payload);
    if (response.ok) {
      yield call(AsyncStorage.setItem, 'userId', response.data.id);
      yield call(AsyncStorage.setItem, 'token', response.data.token);
      yield put(loginSuccess(response.data)); // Supposons que la réponse contient les données utilisateur et le token
      // Dispatchez ici l'action de navigation vers l'écran approprié si nécessaire
      // Exemple : yield put(NavigationActions.navigate('Home'));
    } else {
      yield put(loginFailure('Échec de la connexion')); // Gérez l'échec de la connexion
    }
  } catch (error:any) {
    yield put(loginFailure(error.message)); // Gérez les erreurs de requête
  }
}

export function* handleRegistry(action: any): Generator<any, any, any> {
  try {
    const response = yield call(registryAPI, action.payload);
    if (response.ok) {
      // Enregistrez les données utilisateur après l'enregistrement réussi
      // yield call(AsyncStorage.setItem, 'userId', response.data.id);
      yield put(registrySuccess(response.data));
      // Dispatchez ici l'action de navigation vers l'écran approprié si nécessaire
      // Exemple : yield put(NavigationActions.navigate('Home'));
    } else {
      yield put(registryFailure('Échec de l\'enregistrement'));
    }
  } catch (error:any) {
    yield put(registryFailure(error.message));
  }
}

export function* GetUserById(action: any): Generator<any, any, any> {
  try {
    const userID = action.payload.userID; // Supposons que l'action contient l'ID de l'utilisateur
    const response = yield call(getUserByID, userID);
    if (response.ok) {
      const userData = response.data; // Les données de l'utilisateur récupérées
      yield put(getUserSuccess(userData)); // Envoyer les données utilisateur récupérées à Redux
    } else {
      yield put(getUserFailure('Échec de la récupération des informations utilisateur')); // Gérer l'échec de la récupération des informations utilisateur
    }
  } catch (error:any) {
    yield put(getUserFailure(error.message)); // Gérer les erreurs
  }
}