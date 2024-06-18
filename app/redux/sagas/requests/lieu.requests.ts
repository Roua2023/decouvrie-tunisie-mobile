import axiosInstance from '../../../services/axios';

import { AUDIOLIEUX_CONVERTIR_ENDPOINT, LIEU_BYID_ENDPOINT, LIEU_PROXIMITY_ENDPOINT, LIEU_REC_ENDPOINT, LIEUX_ENDPOINT, PRESENCE_VISITEUR_IN_LIEU_ENDPOINT} from '../../../services/paths';


interface RectangleData {
  topLeft: {
    latitude: number,
    longitude: number
  },
  bottomRight: {
    latitude: number,
    longitude: number
  }
  }

export function lieuProximityAPI(data: RectangleData) {
  return axiosInstance.post(LIEU_PROXIMITY_ENDPOINT, data);
}


export function getLieuxRecomm(visiteurId: string) {
  const url = `${LIEU_REC_ENDPOINT}/${visiteurId}`;
  return axiosInstance.get(url);
}



export function recupererListeLieuxAPI() {
  return axiosInstance.get(LIEUX_ENDPOINT);
}
export function getLieuByIdAPI(lieuId: any) {
  return axiosInstance.get(`${LIEU_BYID_ENDPOINT}/${lieuId}`);
}

export function presenceVisiteurInLieuAPI(lat: number, lng: number) {
  return axiosInstance.get(`${PRESENCE_VISITEUR_IN_LIEU_ENDPOINT}/${lat}/${lng}`);
}

// Fonction pour générer et stocker l'audio d'un lieu
export function convertireTextVersAudioLieuxAPI(visitorId: string,lang:string, text: string) {
  const url = `${AUDIOLIEUX_CONVERTIR_ENDPOINT}/${visitorId}/${lang}`;
  return axiosInstance.post(url,text );
}
