//import clienteApi from '../api/clienteApi';
import { gestorApi } from "../api/gestor.api";

export interface LoginResponse {
    success: boolean;
    message: string;
    data:    Data;
    token:   string;
}

export interface User {
    id:       number;
    name:     string;
    email:    string;
    status:   string;
    rol:      string;
    supervisor_id: number;
    junta_id: number;
}



export const loginAuth =  (options:any) => {
   return gestorApi.post<LoginResponse>("/auth/login",  options );
};