/* eslint-disable @typescript-eslint/no-unused-vars */
//export function* handleLogin(action: any): Generator<any, any, any> {}
import { put, call } from 'redux-saga/effects';
import { changerPasswordAPI, envoyerOtpAPI, forgetPasswordAPI, getUserByID, loginAPI, modifierProfileAPI, registryAPI, supprimerProfileAPI, uploadImageAPI, verifierOtpAPI } from '../requests/auth.requests';
import { loginSuccess, loginFailure, forgetPasswordSuccess, forgetPasswordFailure, verifierOtpSuccess, verifierOtpFailure, envoyerOtpSuccess, envoyerOtpFailure } from '../../slices/auth.slice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { changerPasswordFailure, changerPasswordSuccess, getUserFailure, getUserSuccess, modifierProfileFailure, modifierProfileSuccess, supprimerProfileFailure, supprimerProfileSuccess, uploadImageFailure, uploadImageSuccess } from '../../slices/profil.slice';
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


export function* handleEnvoyerOtp(action: any): Generator<any, any, any> {
  try {
    const response = yield call(envoyerOtpAPI,action.payload.to); // Appel de l'API avec call

    if (response.ok) {
      // Traitez les données en cas de succès de la requête
      yield put(envoyerOtpSuccess(response.data));
      // Dispatchez ici d'autres actions si nécessaire
    } else {
      yield put(envoyerOtpFailure('Échec de l\'envoi de l\'OTP')); // En cas d'échec de la requête
    }
  } catch (error: any) {
    yield put(envoyerOtpFailure(error.message)); // Gestion des erreurs
  }
}


export function* handleVerifierOtp(action: any): Generator<any, any, any> {
  try {
    const { otp, email } = action.payload; // Récupérez l'email et l'otp depuis l'action payload
    const response = yield call(verifierOtpAPI, otp, email); // Appel de l'API avec call

    if (response.status === 200) { // Vérifiez le statut de la réponse
      // Traitez les données en cas de succès de la requête
      yield put(verifierOtpSuccess(response.data));
      // Dispatchez ici d'autres actions si nécessaire
    } else {
      yield put(verifierOtpFailure('Échec de la vérification de l\'OTP')); // En cas d'échec de la requête
    }
  } catch (error: any) {
    yield put(verifierOtpFailure(error.message)); // Gestion des erreurs
  }
}



export function* handleForgetPassword(action: any): Generator<any, any, any> {
  try {
    const { email, newPassword, confirmPassword } = action.payload; // Récupérez les informations depuis l'action payload
    const response = yield call(forgetPasswordAPI, email, newPassword, confirmPassword); // Appel de l'API avec call

    if (response.status === 200) { // Vérifiez le statut de la réponse
      // Traitez les données en cas de succès de la requête
      yield put(forgetPasswordSuccess(response.data));
      // Dispatchez ici d'autres actions si nécessaire
    } else {
      yield put(forgetPasswordFailure('Échec de la modification du mot de passe')); // En cas d'échec de la requête
    }
  } catch (error: any) {
    yield put(forgetPasswordFailure(error.message)); // Gestion des erreurs
  }
}


export function* handleChangerPassword(action: any): Generator<any, any, any> {
  try {
    const { email, oldPassword, newPassword, confirmPassword } = action.payload; // Récupérez les informations depuis l'action payload
    const response = yield call(changerPasswordAPI, email, oldPassword, newPassword, confirmPassword); // Appel de l'API avec call

    if (response.status === 200) { // Vérifiez le statut de la réponse
      // Traitez les données en cas de succès de la requête
      yield put(changerPasswordSuccess(response.data));
      // Dispatchez ici d'autres actions si nécessaire
    } else {
      yield put(changerPasswordFailure('Échec de la modification du mot de passe')); // En cas d'échec de la requête
    }
  } catch (error: any) {
    yield put(changerPasswordFailure(error.message)); // Gestion des erreurs
  }
}


export function* handleModifierProfile(action: any): Generator<any, any, any> {
  try {
    const { id, nom, prenom, email,imageProfile } = action.payload; // Récupérez les informations depuis l'action payload
    const response = yield call(modifierProfileAPI, id, nom, prenom, email,imageProfile); // Appel de l'API avec call

    if (response.status === 200) { // Vérifiez le statut de la réponse
      // Traitez les données en cas de succès de la requête
      yield put(modifierProfileSuccess(response.data));
      // Dispatchez ici d'autres actions si nécessaire
    } else {
      yield put(modifierProfileFailure('Échec de la modification de donnée profile')); // En cas d'échec de la requête
    }
  } catch (error: any) {
    yield put(modifierProfileFailure(error.message)); // Gestion des erreurs
  }
}

export function* handleSupprimerProfile(action: any): Generator<any, any, any> {
  try {
    const response = yield call(supprimerProfileAPI, action.payload.id); // Appel de l'API avec call

    if (response.status === 200) { // Vérifiez le statut de la réponse
      // Traitez les données en cas de succès de la requête
      yield put(supprimerProfileSuccess(response.data));
      // Dispatchez ici d'autres actions si nécessaire
    } else {
      yield put(supprimerProfileFailure('Échec de la modification de donnée profile')); // En cas d'échec de la requête
    }
  } catch (error: any) {
    yield put(supprimerProfileFailure(error.message)); // Gestion des erreurs
  }
}

export function* handleUploadImage(action: any): Generator<any, any, any> {
  try {
    const { file } = action.payload; // Récupérez les informations depuis l'action payload
    const response = yield call(uploadImageAPI, file); // Appel de l'API avec call

    if (response.status === 200) { // Vérifiez le statut de la réponse
      // Traitez les données en cas de succès de la requête
      yield put(uploadImageSuccess(response.data));
      // Dispatchez ici d'autres actions si nécessaire
    } else {
      yield put(uploadImageFailure('Échec de la chargement de image profile')); // En cas d'échec de la requête
    }
  } catch (error: any) {
    yield put(uploadImageFailure(error.message)); // Gestion des erreurs
  }
}