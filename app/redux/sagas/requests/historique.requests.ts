import axiosInstance from '../../../services/axios';

import {HISTORIQUE_ENDPOINT  } from '../../../services/paths';






export function recupererHistoriqueVisites(visiteurId: string) {
  const url = `${HISTORIQUE_ENDPOINT}/${visiteurId}`;
  return axiosInstance.get(url);
}
