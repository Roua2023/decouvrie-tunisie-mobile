import axiosInstance from '../../../services/axios';


import { AUDIO_CONVERTIR_ENDPOINT, AUDIO_RECUP_ENDPOINT, AUDIO_SUPP_ENDPOINT, EXPOS_CODE_ENDPOINT, EXPOS_ENDPOINT } from '../../../services/paths';



export function getExpos(data:  string[]) {
  return axiosInstance.post(EXPOS_ENDPOINT, data);
}

export function getExposParCode(code: string) {
  const url = `${EXPOS_CODE_ENDPOINT}/${code}`;
  return axiosInstance.get(url);
}


// Fonction pour générer et stocker l'audio d'une exposition
export function convertireTextVersAudioAPI(visitorId: string,lang:string, text: string) {
  const url = `${AUDIO_CONVERTIR_ENDPOINT}/${visitorId}/${lang}`;
  return axiosInstance.post(url,text );
}





// non utilisés !!
// Fonction pour supp l'audio d'une exposition
export function supprimerAudioAPI(visitorId: string) {

  const nomFichier = `${visitorId}_E.mp3`;
  const url = `${AUDIO_SUPP_ENDPOINT}/${nomFichier}`;
  return axiosInstance.delete(url);
}


// Fonction pour récupérer l'audio d'une exposition
export function recupererAudioAPI(visitorId: string) {

  const nomFichier = `${visitorId}_E.mp3`;
  const url = `${AUDIO_RECUP_ENDPOINT}/${nomFichier}`;
  return axiosInstance.get(url);
}