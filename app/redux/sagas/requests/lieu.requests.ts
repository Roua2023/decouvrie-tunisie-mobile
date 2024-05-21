import axiosInstance from '../../../services/axios';

import { LIEU_PROXIMITY_ENDPOINT, LIEU_REC_ENDPOINT, LIEUX_ENDPOINT } from '../../../services/paths';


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
