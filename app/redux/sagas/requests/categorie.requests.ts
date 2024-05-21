import axiosInstance from '../../../services/axios';


import { categories_ENDPOINT} from '../../../services/paths';



export function recupererCategoriesAPI() {
  return axiosInstance.get(categories_ENDPOINT);
}

