/* eslint-disable @typescript-eslint/no-unused-vars */
//export function* handleLogin(action: any): Generator<any, any, any> {}
import { put, call } from 'redux-saga/effects';


import { convertireTextVersAudioAPI, getExpos, getExposParCode, recupererAudioAPI } from '../requests/expos.requests';
import { getListExposFailure, getListExposSuccess } from '../../slices/expos.slice';
import { recupererExpositionParCodeFailure, recupererExpositionParCodeSuccess } from '../../slices/exposCode.slice';
import { convertireTextVersAudioEtStokerFailure, convertireTextVersAudioEtStokerSuccess, recupererAudioFailure, recupererAudioSuccess } from '../../slices/audio.slice';

//recuperer les expositions par ids beacons
export function* handleExposByids(action: any): Generator<any, any, any> {
  try {
    const response = yield call(getExpos, action.payload);
    if (response.ok) {
    
      yield put(getListExposSuccess(response.data)); 
      console.log("from handler",response.data);
      
      // Supposons que la réponse contient les données utilisateur et le token
      // Dispatchez ici l'action de navigation vers l'écran approprié si nécessaire
      // Exemple : yield put(NavigationActions.navigate('Home'));
    } else {
      yield put(getListExposFailure('Échec de la connexion')); // Gérez l'échec de la connexion
    }
  } catch (error:any) {
    yield put(getListExposFailure(error.message)); // Gérez les erreurs de requête
  }
}

//recuperer les expositions par code
export function* handleExposParCode(action: any): Generator<any, any, any> {
  try {
    const code = action.payload.code; 
    const response = yield call(getExposParCode, code);
    if (response.ok) {
      const expo = response.data; // Les données récupérées
      yield put(recupererExpositionParCodeSuccess(expo)); // Envoyer les données  récupérées à Redux
    } else {
      yield put(recupererExpositionParCodeFailure('Échec de la récupération des informations')); // Gérer l'échec de la récupération des informations utilisateur
    }
  } catch (error:any) {
    yield put(recupererExpositionParCodeFailure(error.message)); // Gérer les erreurs
  }
}

//genrer l'audio d'une exposition detectée
export function* handleGenerateAndStoreAudio(action: any): Generator<any, any, any> {
  try {
    const { visitorId,lang,text } = action.payload;
    const response = yield call(convertireTextVersAudioAPI, visitorId,lang, text);
    if (response.ok) {

      const audio = response.data;
      yield put(convertireTextVersAudioEtStokerSuccess(audio)); // Envoyer une action de succès à Redux
    } else {
      yield put(convertireTextVersAudioEtStokerFailure('Échec de la génération de l\'audio')); // Gérer l'échec de la génération de l'audio
    }
  } catch (error:any) {
    yield put( convertireTextVersAudioEtStokerFailure(error.message)); // Gérer les erreurs
  }
}
//recuperer l'audio d'une exposition detectée
export function* handleGetAudio(action: any): Generator<any, any, any> {
  try {
    const { visitorId} = action.payload;
    const response = yield call(recupererAudioAPI, visitorId);
    if (response.ok) {
      const audioData = response.data; // Les données récupérées
      yield put(recupererAudioSuccess(audioData)); // Envoyer les données récupérées à Redux
    } else {
      yield put(recupererAudioFailure('Échec de la récupération de l\'audio')); // Gérer l'échec de la récupération de l'audio
    }
  } catch (error:any) {
    yield put(recupererAudioFailure(error.message)); // Gérer les erreurs
  }
}

//supprimer un audio apres une visite
// export function* handleSupprimerAudio(action: any): Generator<any, any, any> {
//   try {
//     const { visitorId } = action.payload;
//     const response = yield call(supprimerAudioAPI, visitorId);
//     if (response.ok) {
//       yield put(supprimerAudioSuccess(visitorId)); // Envoyer une action de succès à Redux avec l'ID du visiteur
//     } else {
//       yield put(supprimerAudioFailure('Échec de la suppression de l\'audio')); // Gérer l'échec de la suppression de l'audio
//     }
//   } catch (error:any) {
//     yield put(supprimerAudioFailure(error.message)); // Gérer les erreurs
//   }
// }


