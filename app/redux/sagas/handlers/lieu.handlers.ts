/* eslint-disable @typescript-eslint/no-unused-vars */
import { put, call } from 'redux-saga/effects';
import {  convertireTextVersAudioLieuxAPI, getLieuByIdAPI, getLieuxRecomm, lieuProximityAPI, presenceVisiteurInLieuAPI, recupererListeLieuxAPI } from '../requests/lieu.requests';
import { lieuByIdFailure, lieuByIdSuccess, lieuProximityFailure, lieuProximitySuccess, presenceVisiteurFailure, presenceVisiteurSuccess, recupererListeLieuxFailure, recupererListeLieuxSuccess } from '../../slices/lieu.slice';
import { recupererLieuxParPreferenceFailure, recupererLieuxParPreferenceSuccess } from '../../slices/lieuxrecom.slice';


export function* handleLieuProximity(action: any): Generator<any, any, any> {
    try {
      const response = yield call(lieuProximityAPI, action.payload);
      if (response.ok) {
        // Enregistrez les données utilisateur après l'enregistrement réussi
        // yield call(AsyncStorage.setItem, 'userId', response.data.id);
        yield put(lieuProximitySuccess(response.data));
        // Dispatchez ici l'action de navigation vers l'écran approprié si nécessaire
        // Exemple : yield put(NavigationActions.navigate('Home'));
      } else {
        yield put(lieuProximityFailure('Échec de l\'enregistrement'));
      }
    } catch (error:any) {
      yield put(lieuProximityFailure(error.message));
    }
  }

  //
  export function* handleLieuxRecom(action: any): Generator<any, any, any> {
    try {
      const visiteurId = action.payload.visiteurId; 
      const response = yield call(getLieuxRecomm, visiteurId);
      if (response.ok) {
        const lieux = response.data; // Les données récupérées
        yield put(recupererLieuxParPreferenceSuccess(lieux)); // Envoyer les données  récupérées à Redux
      } else {
        yield put(recupererLieuxParPreferenceFailure('Échec de la récupération des informations utilisateur')); // Gérer l'échec de la récupération des informations utilisateur
      }
    } catch (error:any) {
      yield put(recupererLieuxParPreferenceFailure(error.message)); // Gérer les erreurs
    }
  }

//recuperer tous les  lieux
export function* handleLieux(action: any): Generator<any, any, any> {
  try {
    const response = yield call(recupererListeLieuxAPI);
    if (response.ok) {
    
      yield put( recupererListeLieuxSuccess(response.data)); 
      console.log("from handler",response.data);
      
      
    } else {
      yield put(recupererListeLieuxFailure('Échec de la connexion')); // Gérez l'échec de la connexion
    }
  } catch (error:any) {
    yield put(recupererListeLieuxFailure(error.message)); // Gérez les erreurs de requête
  }
}


export function* handleLieuById(action: any): Generator<any, any, any> {
  try {
    const response = yield call(getLieuByIdAPI, action.payload.lieuId);
    if (response.ok) {
      // Traitement des données en cas de succès de la requête
      yield put(lieuByIdSuccess(response.data));
      // Dispatchez ici l'action de navigation vers l'écran approprié si nécessaire
      // Exemple : yield put(NavigationActions.navigate('Home'));
    } else {
      yield put(lieuByIdFailure('Échec de la récupération des données du lieu'));
    }
  } catch (error:any) {
    yield put(lieuByIdFailure(error.message));
  }
}










export function* handlePresenceVisiteurInLieu(action: any): Generator<any, any, any> {
try {
  const response = yield call(presenceVisiteurInLieuAPI, action.payload.latitude, action.payload.longitude);
  if (response.ok) {
    // Enregistrez les données utilisateur après l'enregistrement réussi
    // yield call(AsyncStorage.setItem, 'userId', response.data.id);
    yield put(presenceVisiteurSuccess(response.data));
    // Dispatchez ici l'action de navigation vers l'écran approprié si nécessaire
    // Exemple : yield put(NavigationActions.navigate('Home'));
  } else {
    yield put(presenceVisiteurFailure('Échec de l\'enregistrement'));
  }
} catch (error:any) {
  yield put(presenceVisiteurFailure(error.message));
}
}


//genrer l'audio d'une exposition detectée
export function* handleGenerateAndStoreAudioLieux(action: any): Generator<any, any, any> {
  try {
    const { visitorId,lang,text } = action.payload;
    const response = yield call(convertireTextVersAudioLieuxAPI, visitorId,lang, text);
    if (response.ok) {

      const audio = response.data;
      yield put(convertireTextVersAudioEtStokerLieuxSuccess(audio)); // Envoyer une action de succès à Redux
    } else {
      yield put(convertireTextVersAudioEtStokerLieuxSuccess('Échec de la génération de l\'audio')); // Gérer l'échec de la génération de l'audio
    }
  } catch (error:any) {
    yield put( convertireTextVersAudioEtStokerLieuxSuccess(error.message)); // Gérer les erreurs
  }
}
function convertireTextVersAudioEtStokerLieuxSuccess(audio: any): any {
  throw new Error('Function not implemented.');
}

