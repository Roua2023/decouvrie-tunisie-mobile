import {takeLeading} from '@redux-saga/core/effects';
import {loginRequest} from '../slices/auth.slice';
import {GetUserById, handleLogin, handleRegistry} from './handlers/auth.handlers';
import { handleExposByids, handleExposParCode, handleGenerateAndStoreAudio, handleGetAudio } from './handlers/expos.handlers';
import { getListExposRequest } from '../slices/expos.slice';
import { getUserRequest } from '../slices/profil.slice';
import { registryRequest } from '../slices/register.slice';
import { lieuProximityRequest, recupererListeLieuxRequest } from '../slices/lieu.slice';
import { handleLieuProximity, handleLieux, handleLieuxRecom } from './handlers/lieu.handlers';
import { recupererLieuxParPreferenceRequest } from '../slices/lieuxrecom.slice';
import { recupererExpositionParCodeRequest } from '../slices/exposCode.slice';
import { recupererHistoriqueRequest } from '../slices/historique.slice';
import { handleHistoriqueVisites } from './handlers/historique.handlers';
import { convertireTextVersAudioEtStokerRequest, recupererAudioRequest } from '../slices/audio.slice';
import { recupererListeCategoriesRequest } from '../slices/categorie.slice';
import { handleCategories } from './handlers/categories.handlers';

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
  yield takeLeading(recupererListeCategoriesRequest.type, handleCategories);




  

  


}
