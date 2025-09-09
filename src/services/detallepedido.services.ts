import { gestorApi } from '../api/gestor.api';


export const update = (id:number,pedidos:Request) => {
    return gestorApi.put(`/detallepeticion/${id}`, pedidos )
 };

 export const updateped = (id:number,pedidos:Request) => {
    return gestorApi.put(`/peticiones/${id}`, pedidos )
 };

 export const detallepedido = (cedula:string) => {
   return gestorApi.get(`/detallepeticion/cedula/${cedula}`)
 };

 export const _delete = (id: string) => {
   return gestorApi.delete(`/detallepeticion/${id}`)
 };