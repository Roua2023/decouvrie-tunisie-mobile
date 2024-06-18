import axiosInstance from '../../../services/axios';

import { CATEGORIE_LIEU_BYID_ENDPOINT, HORAIRE_BY_ID_LIEU_ENDPOINT, LIEU_BYID_ENDPOINT, LIEU_PROXIMITY_ENDPOINT } from '../../../services/paths';


export function getHoraireByLieuIdAPI(lieuId: any) {
  return axiosInstance.get(`${HORAIRE_BY_ID_LIEU_ENDPOINT}/${lieuId}`);
}
