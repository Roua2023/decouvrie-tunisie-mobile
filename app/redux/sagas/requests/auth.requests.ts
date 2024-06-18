import axiosInstance from '../../../services/axios';


import { CHANGER_PASSWORD_ENDPOINT, DELETE_PROFILE_ENDPOINT, ENVOYER_OTP_ENDPOINT, FORGET_PASSWORD_ENDPOINT, LOGIN_ENDPOINT, MODIFIER_PROFILE_ENDPOINT, PROFIL_ENDPOINT, REGISTRY_ENDPOINT, UPLOAD_IMAGE_ENDPOINT, VERIFIER_OTP_ENDPOINT } from '../../../services/paths';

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


export function envoyerOtpAPI(to: string) {
  return axiosInstance.post(`${ENVOYER_OTP_ENDPOINT}/${to}`);
}

export function verifierOtpAPI(email:string, otp:any) {
  return axiosInstance.post(`${VERIFIER_OTP_ENDPOINT}/${otp}`,{email});
}


export function forgetPasswordAPI(email:string, newPassword:string, confirmPassword:string) {
  return axiosInstance.put(`${FORGET_PASSWORD_ENDPOINT}/${email}`,{newPassword, confirmPassword});
}

export function changerPasswordAPI(email:string, oldPassword:string,  newPassword:string, confirmPassword:string) {
  return axiosInstance.put(`${CHANGER_PASSWORD_ENDPOINT}/${email}`,{oldPassword, newPassword, confirmPassword});
}

export function modifierProfileAPI(id:string, nom:string,  prenom:string, email:string,imageProfile:any) {
  return axiosInstance.put(`${MODIFIER_PROFILE_ENDPOINT}/${id}`,{nom, prenom, email,imageProfile});
}

export function supprimerProfileAPI(id:string) {
  return axiosInstance.delete(`${DELETE_PROFILE_ENDPOINT}/${id}`);
}


export function uploadImageAPI(file:any) {
  const formData = new FormData();
  formData.append('file',file)
  return axiosInstance.post(`${UPLOAD_IMAGE_ENDPOINT}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
}
