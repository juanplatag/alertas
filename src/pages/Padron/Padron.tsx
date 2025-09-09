import { useState, useRef, useContext } from "react";
import Swal from "sweetalert2";
//import ReactToPrint from "react-to-print";
import { useReactToPrint } from "react-to-print";
import * as solicitudService from "../../services/solicitud.services";

//import { Solicitantes } from "./components/Solicitantes";
import { Solicitantes } from "./components/Solicitantes";
import { useNavigate } from "react-router-dom";
import { CRMContext } from "../../context/CRMContext";
import Spinners from "../../components/Spinners";

const Padron = () => {
  const navigate = useNavigate();
  const [auth, guardarAuth] = useContext<any>(CRMContext);
  if (!auth.auth) {
    navigate("/login");
  }

  const contentRef = useRef<HTMLDivElement>(null);
  const reactToPrintFn = useReactToPrint({ contentRef });

  const [clte, SetClte] = useState([]);
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const [datosCriterio, guardarCriterio] = useState({
    cedula: "",
  });

  const actualizarState = (e: ChangeEvent<HTMLInputElement>): void => {
    guardarCriterio({
      ...datosCriterio,
      [e.target.name]: e.target.value,
    });
  };

  // Validar el formulario
  const validarCriterio = (e: FormEvent): void => {
    e.preventDefault();
    // Destructuring
    const { cedula } = datosCriterio;

    // revisar que las propiedades del state tengan contenido
    let valido = !cedula.length;

    if (valido) {
      Swal.fire({
        icon: "warning",
        title: "No results",
        text: "La cédula es obligatoria para la busqueda",
        confirmButtonColor: "#3085d6",
      });
    } else {
      // buscardetalle();
      buscarsolicitantes();
      //console.log(datosCriterio);
    }
  };

  const buscarsolicitantes = async () => {
    try {
      await setLoading(true);
      const { data } = await solicitudService.getPadron(datosCriterio.cedula);
      //  console.log(data.data[0]);
      await SetClte(data.data[0]);
      await setLoading(false);
      await setVisible(true);
    } catch (error) {
      await setLoading(false);
      await setVisible(false);
      Swal.fire({
        icon: "warning",
        title: "No results",
        text: "No existe cédula en el padrón",
        confirmButtonColor: "#3085d6",
      });
    }
  };

  return (
    <>
      <div className="flex justify-center mb-5">
        <div className="max-w-md px-4 mx-auto">
          <div className="card lg:min-w-96">
            <div className="p-4">
              <div className="flex justify-between items-center">
                <h4 className="card-title mb-1">Padrón</h4>
              </div>
              <div className="pt-5">
                <form onSubmit={validarCriterio}>
                  <div className="mb-3">
                    <label htmlFor="exampleInputEmail1" className="mb-2">
                      Cédula
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Cédula"
                      name="cedula"
                      onChange={actualizarState}
                    />
                  </div>

                  <div className="flex justify-end items-center gap-2 pt-3 border-t dark:border-slate-700">
                    <button type="submit" className="btn bg-primary text-white">
                      Buscar
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      {loading ? (
        <>
          <Spinners />
        </>
      ) : (
        <>
          {visible && (
            <>
              <div ref={contentRef} className="max-w-xxl mx-auto p-5">
                {/*<div id="content-id"> */}
                {/* <div ref={targetRef}> */}
                <div className="card">
                  <div className="p-6">
                    <Solicitantes clte={clte} />
                  </div>
                </div>
                {/*</div> */}
              </div>
              <div className="flex justify-end items-center gap-2 pt-3 border-t dark:border-slate-700">
                <button
                  className="btn btn-sm bg-danger text-white"
                  onClick={() => reactToPrintFn()}
                >
                  Imprimir
                </button>
              </div>
            </>
          )}
        </>
      )}
    </>
  );
};

export default Padron;
