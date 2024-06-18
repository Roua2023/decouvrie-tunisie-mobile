import axiosInstance from '../../../services/axios';

import {HISTORIQUE_ENDPOINT, SCORE_LIEU_ENDPOINT  } from '../../../services/paths';






export function recupererHistoriqueVisites(visiteurId: string) {
  const url = `${HISTORIQUE_ENDPOINT}/${visiteurId}`;
  return axiosInstance.get(url);
}


export function scoreLIEUAPI(id:string) {
  return axiosInstance.get(`${SCORE_LIEU_ENDPOINT}/${id}`);
}