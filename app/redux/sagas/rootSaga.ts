import {takeLeading} from '@redux-saga/core/effects';
import {envoyerOtpRequest, forgetPasswordRequest, loginRequest, verifierOtpRequest} from '../slices/auth.slice';
import {GetUserById, handleChangerPassword, handleEnvoyerOtp, handleForgetPassword, handleLogin, handleModifierProfile, handleRegistry, handleSupprimerProfile, handleUploadImage, handleVerifierOtp} from './handlers/auth.handlers';
import { handleExposByids, handleExposParCode, handleGenerateAndStoreAudio, handleGetAudio } from './handlers/expos.handlers';
import { getListExposRequest } from '../slices/expos.slice';
import { changerPasswordRequest, getUserRequest, modifierProfileRequest, supprimerProfileRequest, uploadImageRequest } from '../slices/profil.slice';
import { registryRequest } from '../slices/register.slice';
import { lieuByIdRequest, lieuProximityRequest, presenceVisiteurRequest, recupererListeLieuxRequest } from '../slices/lieu.slice';
import { handleGenerateAndStoreAudioLieux, handleLieuById, handleLieuProximity, handleLieux, handleLieuxRecom, handlePresenceVisiteurInLieu } from './handlers/lieu.handlers';
import { recupererLieuxParPreferenceRequest } from '../slices/lieuxrecom.slice';
import { recupererExpositionParCodeRequest } from '../slices/exposCode.slice';
import { recupererHistoriqueRequest, scoreLieuRequest } from '../slices/historique.slice';
import { handleHistoriqueVisites, handleScoreLieu } from './handlers/historique.handlers';
import { convertireTextVersAudioEtStokerLieuxRequest, convertireTextVersAudioEtStokerRequest, recupererAudioRequest } from '../slices/audio.slice';
import { categorieLieuByIdRequest, recupererListeCategoriesRequest } from '../slices/categorie.slice';
import { handleCategorieByLieuId, handleCategories } from './handlers/categories.handlers';
import { envoyerNotifRequest } from '../slices/notif.slice';
import { handleEnvoyerNotif } from './handlers/notification.handlers';
import { handleHoraireByLieuId, horaireByLieuIdRequest } from '../slices/horaireByLieuId.slice';

export function* watcherSaga() {
  yield takeLeading(loginRequest.type, handleLogin);
  yield takeLeading(getListExposRequest.type, handleExposByids);
  yield takeLeading(getUserRequest.type, GetUserById);
  yield takeLeading(registryRequest.type, handleRegistry);
  yield takeLeading(lieuProximityRequest.type, handleLieuProximity);
  yield takeLeading(recupererLieuxParPreferenceRequest.type, handleLieuxRecom);
  yield takeLeading( recupererListeLieuxRequest.type, handleLieux);
  yield takeLeading(recupererExpositionParCodeRequest.type, handleExposParCode);
  yield takeLeading(recupererHistoriqueRequest.type, handleHistoriqueVisites);
  yield takeLeading(recupererAudioRequest.type, handleGetAudio);
  yield takeLeading(convertireTextVersAudioEtStokerRequest.type, handleGenerateAndStoreAudio);
  yield takeLeading(convertireTextVersAudioEtStokerLieuxRequest.type, handleGenerateAndStoreAudioLieux);

  yield takeLeading(recupererListeCategoriesRequest.type, handleCategories);
  yield takeLeading(envoyerNotifRequest.type, handleEnvoyerNotif);

  yield takeLeading(lieuByIdRequest.type, handleLieuById);

  yield takeLeading(categorieLieuByIdRequest.type, handleCategorieByLieuId);
  yield takeLeading(horaireByLieuIdRequest.type, handleHoraireByLieuId);
  yield takeLeading(presenceVisiteurRequest.type, handlePresenceVisiteurInLieu);
 

  yield takeLeading(envoyerOtpRequest.type, handleEnvoyerOtp);
  yield takeLeading(verifierOtpRequest.type, handleVerifierOtp);
  yield takeLeading(forgetPasswordRequest.type, handleForgetPassword);

  yield takeLeading(changerPasswordRequest.type, handleChangerPassword);

  yield takeLeading(modifierProfileRequest.type, handleModifierProfile);
  yield takeLeading(supprimerProfileRequest.type, handleSupprimerProfile);
  yield takeLeading(uploadImageRequest.type, handleUploadImage);
  yield takeLeading(scoreLieuRequest.type, handleScoreLieu);



  

  


}
