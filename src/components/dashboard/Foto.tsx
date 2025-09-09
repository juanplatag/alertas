import { useEffect, useState } from "react";

//const urlImages = "http://localhost:8000/images/"
const urlImages = "https://admin.monicomu.com/images/"
export interface ComponentProps {
    imagen_header: string;
  }

export const Foto = ({imagen_header}:ComponentProps) => {
    const [imagenheader, setImagenHeader] = useState("");

      const consultarAPI = async () => {
        try {
          if (imagen_header){
            const url = urlImages + imagen_header
            await setImagenHeader(url);
          }else{
            await setImagenHeader("/assets/images/fondo.jpg");
          }
        } catch (error: any) {
          await setImagenHeader("");
        }
      };
    
      useEffect(() => {
        consultarAPI();
      }, []);

  /*const consultarAPI = async () => {
    try {
      const criterio = {
        anio: anio,
        junta_id: junta_id,
      };
      const { data }: any = await TableroServices.getSolicitudes(criterio);
      await setResponse(data.data);
    } catch (error: any) {
      await setMessage(error.response.data.message || "Información incorrecta");
    }
  };

  useEffect(() => {
    consultarAPI();
  }, []);
  */
  return (
    <div className="sm:rounded-s-md h-full">
      <img
        className="w-full h-auto sm:rounded-tl-md rounded-t-md h-56 w-44 rounded"
        src={imagenheader}
        alt="Image Description"
      />
    </div>
  );
};
