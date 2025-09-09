import { useState, useContext } from "react";
import Addencuesta from "./components/Addencuesta";
import Personas from "./components/Personas";
import Serviciosbasicos from "./components/Serviciosbasicos";
import Mobiliario from "./components/Mobiliario";
import { CRMContext } from "../../context/CRMContext";

const Encuesta = () => {
  const [auth, guardarAuth] = useContext<any>(CRMContext);
  //console.log(auth);
  const [PersonaVisible, setPersonaVisible] = useState(false);
  const [ServiciosBasicosVisible, setServiciosBasicos] = useState(false);
  const [MobiliarioVisible, setMobiliario] = useState(false);
  const [btnEncuentasVisible, setbtnEncuentasVisible] = useState(true);
  const [btnServiciosVisible, setbtnServiciosVisible] = useState(true);
  const [btnMobiliarioVisible, setbtnMobiliarioVisible] = useState(true);
  const [Encuestas, SetEncuestas] = useState([]);

  const ActualizaEstado = () => {
    setPersonaVisible(false);
    setServiciosBasicos(false);
    setMobiliario(false);
    setbtnEncuentasVisible(true);
    setbtnServiciosVisible(true);
    setbtnMobiliarioVisible(true);
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-6 mt-6">
        <div className="col-span-1">
          <Addencuesta
            setPersonaVisible={setPersonaVisible}
            ActualizaEstado={ActualizaEstado}
            SetEncuestas={SetEncuestas}
            setbtnEncuentasVisible={setbtnEncuentasVisible}
            btnEncuentasVisible={btnEncuentasVisible}
            junta_id={auth.junta_id}
            user_id={auth.user_id}
            supervisor_id={auth.supervisor_id}  
          />
          <br></br>
          {PersonaVisible && (
            <Personas 
              Encuestas={Encuestas} 
              junta_id={auth.junta_id} 
              setServiciosBasicos={setServiciosBasicos}
              setMobiliario={setMobiliario}
            />
          )}
          <br></br>
          {ServiciosBasicosVisible && (
            <Serviciosbasicos 
              Encuestas={Encuestas} 
              junta_id={auth.junta_id} 
              setbtnServiciosVisible={setbtnServiciosVisible}
              btnServiciosVisible={btnServiciosVisible}
            />
          )}
          <br></br>
          {MobiliarioVisible && (
            <Mobiliario 
               Encuestas={Encuestas} 
               junta_id={auth.junta_id} 
               setbtnMobiliarioVisible={setbtnMobiliarioVisible}
               btnMobiliarioVisible={btnMobiliarioVisible}              
            />
          )}
        </div>
      </div>
    </>
  );
};

export default Encuesta;
