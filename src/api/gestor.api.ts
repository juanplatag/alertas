import axios from 'axios';
import  { dencrypta }   from '../utils/crypto'

//  baseURL: 'http://localhost:8000/api'
//  baseURL: 'https://cotizador.asegurancon.com/api'
const gestorApi = axios.create({
  baseURL: 'https://cotizador.asegurancon.com/api'
});


// Todo: interceptors
// Leer el store de Zustand
gestorApi.interceptors.request.use(
  async (config) => {

    const token = await localStorage.getItem('tokenMuestra')
    if (token || token != null) {
      const datosToken = await dencrypta(token)
      config.headers['Authorization'] = `Bearer ${ datosToken }`;
    }

    return config;
  }
)



export {
  gestorApi
}
