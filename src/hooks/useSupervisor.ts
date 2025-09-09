import { useState, useEffect,useContext } from 'react';
import * as SupervisorService from '../services/supervisor.services';
import { CRMContext } from "../context/CRMContext";


export const useSupervisor = () => {
     const [auth, guardarAuth] = useContext<any>(CRMContext);
    const [response2, setResponse2]   = useState([])
    const [error, setError]         = useState(false);
    const [message, setMessage]     = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [refreshData, setRefreshData]   = useState(false)
   //const DatosRef = useRef<Convenio[]>([]);
    //DatosRef.current = response
   
    const consultarAPI = async () => {
        try {
            //disabled={auth.rol === "Super" ? false : true}
            if (auth.rol === "Super") {
               const  { data }:any = await SupervisorService.getAllIndex();
               await setResponse2(data.data);
               await setIsLoading(false);
            }  else  {    
              const  { data }:any = await SupervisorService.getAll(auth.junta_id);
              await setResponse2(data.data);
              await setIsLoading(false);
            }
               
            
        } catch (error:any){
            await setError(true);
            await setIsLoading(false);
            await setMessage(error.response.data.message || 'Información incorrecta');
        }
    }  


	
    useEffect(() => {
      consultarAPI();
    }, [refreshData]);

    return { response2, error,  message, isLoading,refreshData,setRefreshData };
};