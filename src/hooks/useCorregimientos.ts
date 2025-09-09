import { useState, useEffect } from 'react';
import * as CorregimientosService from '../services/corregimientos.services';



export const useCorregimientos = (id:number) => {

    const [response, setResponse]   = useState([])
    const [error, setError]         = useState(false);
    const [message, setMessage]     = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [refreshData, setRefreshData]   = useState(false)
   //const DatosRef = useRef<Convenio[]>([]);
    //DatosRef.current = response
   
    const consultarAPI = async () => {
        try {
            const  { data }:any = await CorregimientosService.getAll(id);
            await setResponse(data.data);
            await setIsLoading(false);
        } catch (error:any){
            await setError(true);
            await setIsLoading(false);
            await setMessage(error.response.data.message || 'Información incorrecta');
        }
    }  


	
    useEffect(() => {
      consultarAPI();
    }, [refreshData]);

    return { response, error,  message, isLoading,refreshData,setRefreshData };
};