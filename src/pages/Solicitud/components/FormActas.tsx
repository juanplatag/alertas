import {  useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import * as SolicitudService from "../../../services/solicitud.services";
import useNotify from "../../../hooks/useNotify"

const schema = z.object({
  informe_social: z 
  .string(),
  acta_entrega: z 
  .string(),

});

type FormFields = z.infer<typeof schema>;

export const FormActas = ({onCancel,refrescar,dataEdit}:any) => {

    const { notifyLoading, notifyLoadingUpdate, notifyError } = useNotify()

    const [Imagenes, SetImagenes] = useState({
      informe_social: {},
      acta_entrega: {},
    });
   // console.log(dataEdit.name)

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
      } = useForm<FormFields>({
        defaultValues: {
          informe_social: "",
          acta_entrega: ""
        },
        resolver: zodResolver(schema),
      });
    
      const onSubmit: SubmitHandler<FormFields> = async (criterio) => {
        const toastId = notifyLoading('Salvando...')
        try {
          //criterio.imagen_foto  =   Imagenes.imagen_foto
          //criterio.imagen_pdf  =   Imagenes.imagen_pdf
          const datos = {
            informe_social  :   Imagenes.informe_social,
            acta_entrega  :   Imagenes.acta_entrega
          }
          const { data }= await SolicitudService.updateInformes(dataEdit.id,datos);
 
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

      const handleFileHeaderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files) {
          SetImagenes({
            ...Imagenes,
            informe_social: e.target.files[0],
          });
        }
      };
    
      const handleFilePdfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files) {
          SetImagenes({
            ...Imagenes,
            acta_entrega: e.target.files[0],
          });
        }
      };
   
  return (
    <>
    <form  onSubmit={handleSubmit(onSubmit)}>


        <div className="mb-6">
          <label className="mb-1" htmlFor="example-fileinput">
            Informe Social
          </label>
          <input
            type="file"
            className="form-input border"
            name="informe_social"
            onChange={handleFileHeaderChange}
          />
        </div>

        <div className="mb-6">
          <label className="mb-1" htmlFor="example-fileinput">
            Acta de entrega
          </label>
          <input
            type="file"
            className="form-input border"
            name="acta_entrega"
            onChange={handleFilePdfChange}
          />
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


