import axiosInstance from '../../../services/axios';


import { LOGIN_ENDPOINT, PROFIL_ENDPOINT, REGISTRY_ENDPOINT } from '../../../services/paths';

interface LoginData {
  email: string;
  password: string;
}
interface RegistryData {
  nom: string;
  prenom: string;
  imageProfile: string;
  email: string;
  password: string;
  preferences:string[];
}

export function loginAPI(data: LoginData) {
  return axiosInstance.post(LOGIN_ENDPOINT, data);
}

export function registryAPI(data: RegistryData) {
  return axiosInstance.post(REGISTRY_ENDPOINT, data);
}
export function getUserByID(userID: string) {
  const url = `${PROFIL_ENDPOINT}/${userID}`;
  return axiosInstance.get(url);
}