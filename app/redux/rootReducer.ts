import {combineReducers} from '@reduxjs/toolkit';
import authSlice from './slices/auth.slice';
//import storage from 'redux-persist/lib/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import beaconSlice from './slices/beacon.slice';
import expoSlice from './slices/expos.slice';
import profilSlice from './slices/profil.slice';
import lieuProximitySlice from './slices/lieu.slice';
import lieuRecomSlice from './slices/lieuxrecom.slice';
import expoCodeSlice from './slices/exposCode.slice';
import historiqueSlice from './slices/historique.slice';
import audioSlice from './slices/audio.slice';
import categorieSlice from './slices/categorie.slice';
import Notifslice from './slices/notif.slice';
import horaireByLieuIdSlice from './slices/horaireByLieuId.slice';
const rootPersistConfig = {
  key: 'root',
  storage: AsyncStorage,
  keyPrefix: 'roua-pfe-',
  whitelist: [],
};

const rootReducer = combineReducers({
  auth: authSlice,
  beacon: beaconSlice,
  expo:expoSlice,
  profil:profilSlice,
  lieuProximity:lieuProximitySlice,
  lieuxRec:lieuRecomSlice,
  expoCode:expoCodeSlice,
  historique:historiqueSlice,
  audioexpo:audioSlice,
  categorie:categorieSlice,
  notif:Notifslice,
  horaireByLieuId:horaireByLieuIdSlice,

});

export {rootPersistConfig, rootReducer};
