import axiosInstance from '../../../services/axios';


import { CATEGORIE_LIEU_BYID_ENDPOINT, categories_ENDPOINT} from '../../../services/paths';



export function recupererCategoriesAPI() {
  return axiosInstance.get(categories_ENDPOINT);
}


export function getCategorieLieuByIdAPI(categorieId: string) {
  return axiosInstance.get(`${CATEGORIE_LIEU_BYID_ENDPOINT}/${categorieId}`);
}