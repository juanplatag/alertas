import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CRMContext } from "../../context/CRMContext";
import { Tablero } from "../../components/dashboard/Tablero";
import { Comunidades } from "../../components/dashboard/Comunidades";
import { TipoSolicitud } from "../../components/dashboard/TipoSolicitud";
import { Solicitudes } from "../../components/dashboard/Solicitudes";
import { SolicitudesAprobadas } from "../../components/dashboard/SolicitudesAprobadas";
import { ChequesPartida } from "../../components/dashboard/ChequesPartida";
import { ChequesMes } from "../../components/dashboard/ChequesMes";
import { Foto } from "../../components/dashboard/Foto";

const Dashboard = () => {
  const navigate = useNavigate();
  const anio =  new Date().getFullYear();

  const [auth, guardarAuth] = useContext<any>(CRMContext);
  if (!auth.auth) {
    navigate("/login");
  }

  return (
    <>
    <div className="grid xl:grid-cols-3 lg:grid-cols-3 grid-cols-1 gap-6 mb-6">
      {/*<Foto imagen_header={auth.imagen_header}/>*/}
      <Tablero junta_id={auth.junta_id} />
      <Comunidades junta_id={auth.junta_id} />
    </div>

    <div className="grid md:grid-cols-2 gap-6 mb-6">
       <Solicitudes anio={anio} junta_id={auth.junta_id} />
       <SolicitudesAprobadas anio={anio} junta_id={auth.junta_id} />
    </div>

    <div className="grid xl:grid-cols-3 lg:grid-cols-3 grid-cols-1 gap-6 mb-6">
      <TipoSolicitud junta_id={auth.junta_id} />
      <ChequesPartida junta_id={auth.junta_id} />
      <ChequesMes anio={anio} junta_id={auth.junta_id} />
    </div>



</>
  );
};

export default Dashboard
