
import { put, call } from 'redux-saga/effects';


import AsyncStorage from '@react-native-async-storage/async-storage';
import { envoyerNotifAPI } from '../requests/notification.requests';
import { envoyerNotifFailure, envoyerNotifSuccess } from '../../slices/notif.slice';



export function* handleEnvoyerNotif(action: any): Generator<any, any, any> {
    try {
      const response = yield call(envoyerNotifAPI, action.payload);
      if (response.ok) {
  
        yield put(envoyerNotifSuccess(response.data)); // Supposons que la réponse contient les données utilisateur et le token
        // Dispatchez ici l'action de navigation vers l'écran approprié si nécessaire
        // Exemple : yield put(NavigationActions.navigate('Home'));
      } else {
        yield put(envoyerNotifFailure('Échec de la connexion')); // Gérez l'échec de la connexion
      }
    } catch (error:any) {
      yield put(envoyerNotifFailure(error.message)); // Gérez les erreurs de requête
    }
  }
  







