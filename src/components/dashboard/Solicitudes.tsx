import { useState, useEffect } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import * as TableroServices from "../../services/tablero.services";

export interface ComponentProps {
  anio: number;
  junta_id: number;
}

export const Solicitudes = ({ anio, junta_id }: ComponentProps) => {
  const [response, setResponse] = useState([]);
  const [message, setMessage] = useState(null);

  const consultarAPI = async () => {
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

  return (
    
      <div className="card">
        <div className="p-1">
          <div className="card-header flex justify-between items-center">
            <h4 className="card-title">Solicitudes - {anio}</h4>
          </div>
          <div className="bg-light-subtle border-top border-bottom border-light">
            <ResponsiveContainer width="100%"  aspect={2}>
              <BarChart
                data={response}
                width={500}
                height={320}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="4 1 2" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Solicitudes" fill="#008FFB" />
                <Bar dataKey="Aprobados" fill="#00E396" />
                <Bar dataKey="Rechazadas" fill="#FF4560" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
  );
};
