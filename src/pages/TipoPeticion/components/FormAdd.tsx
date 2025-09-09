import { useEffect, useState, useContext, ChangeEvent, FormEvent } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import * as RequestlistServices from '../../../services/requestlist.services';
import useNotify from "../../../hooks/useNotify"
import { CRMContext } from "../../../context/CRMContext";

interface FormProps {
  onCancel: () => void;
  refrescar: () => void;
}

const schema = z.object({
  name: z 
  .string()
  .min(3, "El campo debe tener 4 caracteres")
});

type FormFields = z.infer<typeof schema>;
 
export const FormAdd = ({onCancel,refrescar}:FormProps) => {

    const { notifyLoading, notifyLoadingUpdate, notifyError } = useNotify()
    const [auth, guardarAuth] = useContext<any>(CRMContext);

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
      } = useForm<FormFields>({
        defaultValues: {
            name: ""
        },
        resolver: zodResolver(schema),
      });
    
      const onSubmit: SubmitHandler<FormFields> = async (criterio) => {
        const toastId = notifyLoading('Salvando...')
        try {
          let dataAdd = criterio
          dataAdd.junta_id = auth.junta_id
              const { data }= await RequestlistServices.create(dataAdd);
     
          notifyLoadingUpdate(toastId, 'Registro guardado', 'success')  
          if(data.success) {
            onCancel() 
            refrescar()
            notifyLoadingUpdate(toastId, 'Registro guardado', 'success')
             
          }else{
        //   notifyLoadingUpdate(toastId, `${data.message}`, 'error')
          }  
          //console.log(data);
        } catch (error) {
          setError("root", {
            message: "xx",
          });
        }
      };  
   
  return (
    <>
    <form  onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-2">
            <input {...register("name")} 
               type="text" 
               placeholder="Nombre de la petición" 
               className="form-input" 
               name="name" 
               id="First_Name"
            />
              {errors.name && <p className="text-danger">{errors.name.message}</p>}
              
        </div>
        
        <div className="flex justify-end items-center gap-2 pt-3 border-t dark:border-slate-700">
            <button className="btn btn-sm bg-secondary text-white" onClick={onCancel}>Salir</button>       
           
            <button disabled={isSubmitting} className="btn btn-sm bg-primary text-white" type="submit">
                {isSubmitting ? "Loading..." : "Grabar"}
            </button> 
        </div>
    </form>
     </>
  );
}


