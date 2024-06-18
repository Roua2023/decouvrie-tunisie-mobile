import axiosInstance from "../../../services/axios";
import { NOTIF_ENDPOINT } from "../../../services/paths";


interface notificationData {
    token:string ;
    title:string;
    body:string;
  }
  
  export function envoyerNotifAPI(data: notificationData) {
    return axiosInstance.post(NOTIF_ENDPOINT, data);
  }
  