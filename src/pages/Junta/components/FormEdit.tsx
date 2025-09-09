import {  useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import * as JuntasService from '../../../services/juntas.services';
import useNotify from "../../../hooks/useNotify"

const schema = z.object({
  name: z 
  .string()
  .min(3, "El campo debe tener 4 caracteres"),
  status: z.enum([
    "Activo",
    "Inactivo"
  ]),
});

type FormFields = z.infer<typeof schema>;

export const FormEdit = ({onCancel,refrescar,dataEdit}:any) => {

    const { notifyLoading, notifyLoadingUpdate, notifyError } = useNotify()


   // console.log(dataEdit.name)

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
      } = useForm<FormFields>({
        defaultValues: {
            name: dataEdit.name,
            status: dataEdit.status
        },
        resolver: zodResolver(schema),
      });
    
      const onSubmit: SubmitHandler<FormFields> = async (criterio) => {
        const toastId = notifyLoading('Salvando...')
        try {
          criterio.id  =   dataEdit.id
          const { data }= await JuntasService.update(criterio);
 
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
        <div className="mb-2 pb-3">
            <input {...register("name")} 
               type="text" 
               placeholder="Nombre de Junta" 
               className="form-input" 
               name="name" 
               id="First_Name"
            />
              {errors.name && <p className="text-danger">{errors.name.message}</p>}
              
        </div>
        
        <div className="mb-6">
            <select className="form-select" {...register("status")}>
                <option value="Activo">Activo</option>
                <option value="Inactivo">Inactivo</option>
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


