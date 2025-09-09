import { useState, useEffect } from "react";
import * as TableroServices from "../../services/tablero.services";

export interface ComponentProps {
  anio: number;
  junta_id?: number;
}

export const ChequesMes = ({ anio,junta_id }: ComponentProps) => {
  const [response, setResponse] = useState([]);
  const [message, setMessage] = useState(null);

  const consultarAPI = async () => {
    try {
      const criterio = {
        anio : anio,
        junta_id : junta_id
      }
     //console.log(criterio)
      const { data }: any = await TableroServices.getChequesMes(criterio);
    //  console.log(data.data)
      await setResponse(data.data);
    } catch (error: any) {
      await setMessage(error.response.data.message || "Información incorrecta");
    }
  };

  useEffect(() => {
    consultarAPI();
  }, []);

  return (
    <div className="card">
      <div className="p-1">
      <div className="card-header flex justify-between items-center">
          <h4 className="card-title">Cantidad cheques por Mes - {anio}</h4>
        </div>
        <div className="relative overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead className="bg-light/40 border-b border-gray-100 dark:bg-light/5 dark:border-b-gray-700">
              <tr>
                <th className="py-1.5 px-4">Mes</th>
                <th className="py-1.5 px-4">Cantidad</th>
                <th className="py-1.5 px-4">Monto</th>
              </tr>
            </thead>
            <tbody>
              {response.map((item, index) => (
                <tr key={index}>
                  <td className="p-2">{item.mes}</td>
                  <td className="p-2">{item.cheques}</td>
                  <td className="p-2">{item.monto}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
