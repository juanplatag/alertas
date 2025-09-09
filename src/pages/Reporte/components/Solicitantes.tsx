import { useContext, useEffect, useState } from "react";
import { CRMContext } from "../../../context/CRMContext";

//const urlImages = "http://localhost:8000/images/"
const urlImages = "https://admin.monicomu.com/images/"

export const Solicitantes = ({ clte }: any) =>  {
  //console.log(clte)
  const [auth, guardarAuth] = useContext<any>(CRMContext);
  const [imagenheader, setImagenHeader] = useState("");

  const consultarAPI = async () => {
    try {
      if (auth.imagen_pdf){
        const url = urlImages + auth.imagen_pdf
       // console.log(url)
        await setImagenHeader(url);
      }else{
        await setImagenHeader("https://www.monicomu.com/assets/images/desktop-dark.png");
      }
    } catch (error: any) {
      await setImagenHeader("");
    }
  };

  useEffect(() => {
    consultarAPI();
  }, []);

  return (
    <>

      <div className="mb-10">
        <div className="flex justify-between items-center">
          <div>
            <img
              src={imagenheader}
                  height="39"
                  width="125"
            
            />
          </div>
          <div>
            <h4 className="text-lg">Historial</h4>
          </div>
        </div>
      </div>
      <div className="mb-14">
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="col-span-1">
            <h6 className="font-semibold text-gray-500 dark:text-gray-200 mb-2">
              Nombre Completo: {clte.nombrecompleto}
            </h6>
            <h6 className="font-semibold text-gray-500 dark:text-gray-200 mb-2">
              Cedula: {clte.cedula}
            </h6>
            <h6 className="font-semibold text-gray-500 dark:text-gray-200 mb-2">
              Telefono: {clte.telefono}
            </h6>
            <h6 className="font-semibold text-gray-500 dark:text-gray-200 mb-2">Dirección: {clte.direccion}</h6>
          </div>
          {/* 
          <div className="col-span-1">
            <div className="flex sm:justify-end space-y-2">
              <div className="grid gap-3">
                <div className="grid grid-cols-4 gap-x-3">
                  <h6 className="col-span-2 font-semibold text-gray-500 dark:text-gray-200">
                    Fecha Sol:
                  </h6>
                  <p className="col-span-2 sm:text-end text-gray-400">
                    {dataEdit.fecha_solicitud}
                  </p>
                </div>
                <div className="grid grid-cols-4 gap-x-3">
                  <h6 className="col-span-2 font-semibold text-gray-500 dark:text-gray-200">
                    Estatus:
                  </h6>
                  <p className="col-span-2 sm:text-end text-gray-400">
                     {estado}
                  </p>
                </div>
                <div className="grid grid-cols-4 gap-x-3">
                  <h6 className="col-span-2 font-semibold text-gray-500 dark:text-gray-200">
                    No Solicitud:
                  </h6>
                  <p className="col-span-2 sm:text-end text-gray-400">
                    {dataEdit.idpeticion}
                  </p>
                </div>
              </div>
            </div>
          </div>
          */}
        </div>
      </div>
    
    </>
  );

};
