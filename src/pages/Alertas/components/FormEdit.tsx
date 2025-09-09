import {  useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import * as AlertasService from '../../../services/alertas.services';
import useNotify from "../../../hooks/useNotify"

const schema = z.object({
  estatus: z.enum([
    "Por Revisión",
    "En Revisión",
    "Escalada",
    "Devuelta para Revisión",
    "Cerrada"
  ]),
});


type FormFields = z.infer<typeof schema>;

export const FormEdit = ({onCancel,refrescar,dataEdit}:any) => {

    const { notifyLoading, notifyLoadingUpdate, notifyError } = useNotify()


    console.log(dataEdit)

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
      } = useForm<FormFields>({
        defaultValues: {
            estatus: dataEdit.estatus
        },
        resolver: zodResolver(schema),
      });
    
      const onSubmit: SubmitHandler<FormFields> = async (criterio) => {
        const toastId = notifyLoading('Salvando...')
        try {
          criterio.id  =   dataEdit.id
          const { data }= await AlertasService.update(criterio);
 
          if(data.success) {
            onCancel() 
            refrescar()
             //console.log("Hola muindo")
             notifyLoadingUpdate(toastId, 'Registro guardado', 'success')
            
          }else{
         //   notifyLoadingUpdate(toastId, `${data.message}`, 'error')
          }  
  
        } catch (error) {
          setError("root", {
            message: "xx",
          });
        }
      };  

    
   
  return (
    <>
    <form  onSubmit={handleSubmit(onSubmit)}>
        
        <div className="mb-6">
            <select className="form-select" 
             {...register("estatus")}>
                <option value="Por Revisión">Por Revisión</option>
                <option value="En Revisión">En Revisión</option>
                <option value="Escalada">Escalada</option>
                <option value="Devuelta para Revisión">Devuelta para Revisión</option>
                <option value="Cerrada">Cerrada</option>
            </select>
        </div>


        <div className="flex justify-end items-center gap-2 pt-3 border-t dark:border-slate-700">
            <button className="btn btn-sm bg-secondary text-white" onClick={onCancel}>Cancelar</button>       
           
            <button disabled={isSubmitting} className="btn btn-sm bg-primary text-white" type="submit">
                {isSubmitting ? "Loading..." : "Grabar"}
            </button> 

        </div>
    </form>
     </>
  );
}


