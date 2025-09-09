import { useEffect, useState, useContext, ChangeEvent, FormEvent } from "react";
import { Link } from "react-router-dom";
import Select from "react-select";
import moment from "moment";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { useComunidades } from "../../hooks/useComunidades";
import * as requestlistService from "../../services/requestlist.services";
import * as solicitudService from "../../services/solicitud.services";
import * as JuntasService from "../../services/juntas.services";
import { CRMContext } from "../../context/CRMContext";
import useNotify from "../../hooks/useNotify";

// Definimos el tipo para las opciones
interface OptionType {
  value: string;
  label: string;
}
const AddSolicitud = () => {
  const navigate = useNavigate();
  const [auth, guardarAuth] = useContext<any>(CRMContext);
  const { notifyLoading, notifyLoadingUpdate, notifyError } = useNotify();
  const { response, error, message, isLoading, refreshData, setRefreshData } =
    useComunidades(auth.junta_id);
  const [options, setOptions] = useState<OptionType[]>([]);
  const [selectedOption, setSelectedOption] = useState<OptionType | null>(null);
  const [Solicitantes, SetSolicitantes] = useState({
    cedula: "",
    nombrecompleto: "",
    fechanacimiento: "",
    genero: "",
    domicilio: "",
    nacionalidad: "",
    telefono: "",
    id_comunidad: "",
    direccion: "",
    distrito: "",
    corregimiento: "",
    junta_id: auth.junta_id,
  });

  const [Peticiones, SetPeticiones] = useState({
    idpeticion: "",
    tiposolicitud: "",
    cedula: "",
    estatus: "",
    fecha_solicitud: "",
    junta_id: "",
    imagen_cedula: null,
    imagen_nota: null,
  });

  const [btnBuscar, SetbtnBuscar] = useState(false);
  const [btnGrabar, SetbtnGrabar] = useState(false);

  const fetchPadron = async () => {
    try {
      SetbtnBuscar(true);

      await SetSolicitantes((prevState) => ({
        ...prevState,
        nombrecompleto: "",
        fechanacimiento: "",
        genero: "",
        domicilio: "",
        nacionalidad: "",
        telefono: "",
        id_comunidad: "",
        direccion: "",
        junta_id: auth.junta_id,
      }));

      await SetPeticiones((prevState) => ({
        ...prevState,
        idpeticion: "",
        tiposolicitud: "",
        cedula: "",
        estatus: "",
        fecha_solicitud: "",
        junta_id: "",
        imagen_cedula: null,
        imagen_nota: null,
      }));

      const { data } = await solicitudService.getSolicitantes(
        Solicitantes.cedula
      );
      //  console.log(data)
      await SetSolicitantes((prevState) => ({
        ...prevState,
        nombrecompleto: data.data[0].nombrecompleto,
        fechanacimiento: data.data[0].fechanacimiento,
        genero: data.data[0].genero,
        domicilio: data.data[0].domicilio,
        nacionalidad: data.data[0].nacionalidad,
        telefono: data.data[0].telefono,
        id_comunidad: data.data[0].id_comunidad,
        direccion: data.data[0].direccion,
        distrito: "-",
        corregimiento: "-",
      }));
      // SetbtnBuscar(false);
      await fetchPadron2();
    } catch (error) {
      try {
        const { data } = await solicitudService.getPadron(Solicitantes.cedula);

        await SetSolicitantes((prevState) => ({
          ...prevState,
          nombrecompleto: data.data[0].nombre,
          fechanacimiento: data.data[0].fecha_nac,
          genero: (data.data[0].sexo = "M" ? "Masculino" : "Femenino"),
          nacionalidad: "Nacional",
          telefono: data.data[0].telefono,
          direccion: data.data[0].direccion,
          distrito: data.data[0].distrito,
          corregimiento: data.data[0].corregimiento,
        }));

        SetbtnBuscar(false);
      } catch (error) {
        SetbtnBuscar(false);
        Swal.fire({
          icon: "warning",
          title: "",
          text: "Cédula no existe en el padron electoral...Complete los datos del formulario",
          confirmButtonColor: "#3085d6",
        });
      }
    }
  };

  //BUSCAR PADRON
  const fetchPadron2 = async () => {
    try {
      const { data } = await solicitudService.getPadron(Solicitantes.cedula);
      await SetSolicitantes((prevState) => ({
        ...prevState,
        distrito: data.data[0].distrito,
        corregimiento: data.data[0].corregimiento,
      }));
      SetbtnBuscar(false);
    } catch (error) {
      SetbtnBuscar(false);
      /* Swal.fire({
      icon: "warning",
      title: "",
      text: "Cédula no existe en el padron electoral...Complete los datos del formulario",
      confirmButtonColor: "#3085d6",
    });*/
    }
  };

  //BUSCAR PADRON

  const fetchData = async () => {
    try {
      const { data } = await requestlistService.getAllId(auth.junta_id);
      // Mapeamos los datos de la API para adaptarlos a react-select
      const fetchedOptions: OptionType[] = await data.data.map((item: any) => ({
        value: item.id, // Cambia según el esquema de tu API
        label: item.name, // Cambia según el esquema de tu API
      }));
      setOptions(fetchedOptions);
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Función que maneja el cambio de selección
  const handleChange = (selected: OptionType[] | null) => {
    if (selected === null || selected.length == 0) {
      setSelectedOption(null);
    } else {
      setSelectedOption(selected);
    }
  };

  const actualizarSolicitantes = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ): void => {
    SetSolicitantes({
      ...Solicitantes,
      [e.target.name]: e.target.value,
    });
  };

  const actualizarPeticiones = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ): void => {
    SetPeticiones({
      ...Peticiones,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileCedulaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files) {
      SetPeticiones({
        ...Peticiones,
        imagen_cedula: e.target.files[0],
      });
    }
  };

  const handleFileNotaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files) {
      SetPeticiones({
        ...Peticiones,
        imagen_nota: e.target.files[0],
      });
    }
  };

  // Validar el formulario
  const validarCriterio = async (e: FormEvent): void => {
    e.preventDefault();
    const idpeticion = new Date().getTime();
    const fechahoy = moment().format("YYYY-MM-DD hh:mm:ss");
    const { tiposolicitud } = Peticiones;
    const {
      cedula,
      nombrecompleto,
      fechanacimiento,
      genero,
      domicilio,
      nacionalidad,
      telefono,
      id_comunidad,
      direccion
    } = Solicitantes;

    /*let valido =
      !cedula.length ||
      !nombrecompleto.length ||
      !fechanacimiento.length ||
      !genero.length ||
      !domicilio.length ||
      !nacionalidad.length ||
      !telefono.length ||
      !id_comunidad ||
      !direccion.length ||
      !tiposolicitud.length ||
      !selectedOption;*/

    if (!cedula.length) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "La cédula es obligatoria",
        confirmButtonColor: "#3085d6",
      });
      return;
    }
    if (!nombrecompleto.length) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "El nombre completo es obligatorio",
        confirmButtonColor: "#3085d6",
      });
      return;
    }
    if (!fechanacimiento.length) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "la fecha de nacimiento es obligatoria",
        confirmButtonColor: "#3085d6",
      });
      return;
    }
    if (!genero.length) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "El género es obligatorio",
        confirmButtonColor: "#3085d6",
      });
      return;
    }
    if (!domicilio.length) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "El domicilio es obligatorio",
        confirmButtonColor: "#3085d6",
      });
      return;
    }
    if (!nacionalidad.length) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "La nacionalidad es obligatoria",
        confirmButtonColor: "#3085d6",
      });
      return;
    }
    if (!telefono.length) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "El teléfono es obligatorio",
        confirmButtonColor: "#3085d6",
      });
      return;
    }
    if (!id_comunidad) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "La comunidad es obligatoria",
        confirmButtonColor: "#3085d6",
      });
      return;
    }
    if (!direccion.length) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "La dirección es obligatoria",
        confirmButtonColor: "#3085d6",
      });
      return;
    }
    if (!tiposolicitud) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "El tipo de solicitud es obligatorio",
        confirmButtonColor: "#3085d6",
      });
      return;
    }
    if (!selectedOption) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "El tipo de petición es obligatorio",
        confirmButtonColor: "#3085d6",
      });
      return;
    }
   // console.log(Peticiones.imagen_cedula)
    //console.log(Object.keys(Peticiones.imagen_cedula).length)
    //const files = Peticiones.imagen_cedula;
    if (!Peticiones.imagen_cedula) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "La imagen de la cédula es obligatoria",
        confirmButtonColor: "#3085d6",
      });
      return;
    }
    if (!Peticiones.imagen_nota) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "La imagen de la nota es obligatoria",
        confirmButtonColor: "#3085d6",
      });
      return;
    }

    //console.log(Object.getOwnPropertyNames(Peticiones.imagen_cedula).length)
   //  return;
    /*if (valido) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Todos los datos son obligatorios",
        confirmButtonColor: "#3085d6",
      });
    } else {*/
      SetbtnGrabar(true);
      const dataPeticiones = {
        idpeticion: idpeticion.toString(),
        tiposolicitud: Peticiones.tiposolicitud,
        cedula: Solicitantes.cedula,
        estatus: "En Tramite",
        fecha_solicitud: fechahoy.toString(),
        junta_id: auth.junta_id,
        id_comunidad: Solicitantes.id_comunidad,
        imagen_cedula: Peticiones.imagen_cedula,
        imagen_nota: Peticiones.imagen_nota,
      };

      const detallePedidos = await selectedOption.map((item: any) => ({
        idpeticion: idpeticion.toString(),
        idtiposolicitud: item.value,
        fecha_solicitud: fechahoy.toString(),
        estatus: "En Tramite",
        junta_id: auth.junta_id,
      }));

      guardar(Solicitantes, dataPeticiones, detallePedidos);
    //}
  };

  const guardar = async (
    Solicitantes: any,
    dataPeticiones: any,
    detallePedidos: any
  ) => {
    //detallePedidos
    /* console.log(Solicitantes);
    console.log("Peticiones");
    console.log(dataPeticiones);
    console.log("detallePedidos");
    console.log(detallePedidos);*/

    const toastId = notifyLoading("Salvando...");
    try {
      const { data } = await JuntasService.getParemetros(auth.junta_id);
      const parametros =
        (await String(data.data[0].anio)) +
        "-" +
        String(data.data[0].secuencia);

      const sol = await Solicitantes;
      delete sol.distrito;
      delete sol.corregimiento;

      // const  { data }  = await JuntasService.getParemetros(auth.junta_id);
      // console.log(String (data.data[0].anio) + '-' + String (data.data[0].secuencia))
      // console.log(sol)
      const data1 = await solicitudService.solicitandes(sol);
      // console.log("data1");
      //  console.log(data1);
      dataPeticiones.idpeticion = parametros;
      const data2 = await solicitudService.Peticiones(dataPeticiones);
      // console.log("data2");
      //  console.log(data2);

      detallePedidos.forEach(async (detallePedidos) => {
        const detPedidos = {
          idpeticion: parametros, //detallePedidos.idpeticion,
          idtiposolicitud: detallePedidos.idtiposolicitud,
          fecha_solicitud: detallePedidos.fecha_solicitud,
          estatus: detallePedidos.estatus,
          junta_id: detallePedidos.junta_id,
        };
        //  console.log(detPedidos)
        const data3 = await solicitudService.detallePedidos(detPedidos);
      });

      if (data1.data.success) {
        SetbtnGrabar(false);
        notifyLoadingUpdate(toastId, "Registro guardado", "success");
        navigate("/solicitud");
      } else {
        SetbtnGrabar(false);
        //   notifyLoadingUpdate(toastId, `${data.message}`, 'error')
      }
      //console.log(data);
    } catch (error) {
      console.log(error);
      setError("root", {
        message: error,
      });
      SetbtnGrabar(false);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-6">
        <div className="card">
          <div className="card-header flex justify-between items-center">
            <h4 className="card-title">Nueva solicitud</h4>
            <div className="flex items-center gap-2">
              <Link
                to={"/solicitud"}
                className="btn btn-sm bg-primary text-white"
                type="button"
              >
                <i className="ri-arrow-left-line text-sm me-1.5"></i>
                <span>Regresar</span>
              </Link>
            </div>
          </div>

          <div className="p-6">
            <form onSubmit={validarCriterio}>
              <div className="grid grid-cols-1 md:grid-cols-2  gap-6">
                <div>
                  <label className="mb-1" htmlFor="example-email">
                    Distrito
                  </label>
                  <input
                    type="text"
                    className="form-input form-input-light"
                    value={Solicitantes.distrito}
                    disabled
                  />
                </div>

                <div>
                  <label className="mb-1" htmlFor="example-email">
                    Corregimiento
                  </label>
                  <input
                    type="text"
                    className="form-input form-input-light"
                    value={Solicitantes.corregimiento}
                    disabled
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    className="form-input"
                    name="cedula"
                    value={Solicitantes.cedula}
                    onChange={actualizarSolicitantes}
                    placeholder="Número de identificación"
                  />

                  <span>
                    <button
                      type="button"
                      className="btn bg-primary  text-white"
                      onClick={() => fetchPadron()}
                    >
                      {btnBuscar ? "Cargando..." : "Buscar"}
                    </button>
                  </span>
                </div>

                <div>
                  <label className="mb-1" htmlFor="example-email">
                    Tipo de Solicitud
                  </label>
                  <select
                    className="form-select"
                    name="tiposolicitud"
                    onChange={actualizarPeticiones}
                  >
                    <option value=""></option>
                    <option value="INDIVIDUAL">INDIVIDUAL</option>
                    <option value="COLECTIVA">COLECTIVA</option>
                    <option value="INSTITUCIONAL">INSTITUCIONAL</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1" htmlFor="example-email">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    name="nombrecompleto"
                    value={Solicitantes.nombrecompleto}
                    onChange={actualizarSolicitantes}
                  />
                </div>

                <div>
                  <label className="mb-1" htmlFor="example-email">
                    Género
                  </label>
                  <select
                    className="form-select"
                    name="genero"
                    onChange={actualizarSolicitantes}
                    value={Solicitantes.genero}
                  >
                    <option value=""></option>
                    <option value="Femenino">Femenino</option>
                    <option value="Masculino">Masculino</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1" htmlFor="example-email">
                    Domicilio
                  </label>
                  <select
                    className="form-select"
                    name="domicilio"
                    value={Solicitantes.domicilio}
                    onChange={actualizarSolicitantes}
                  >
                    <option value=""></option>
                    <option value="Residente">Residente</option>
                    <option value="No Residente">No Residente</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1" htmlFor="example-email">
                    Nacionalidad
                  </label>
                  <select
                    className="form-select"
                    name="nacionalidad"
                    value={Solicitantes.nacionalidad}
                    onChange={actualizarSolicitantes}
                  >
                    <option value=""></option>
                    <option value="Nacional">Nacional</option>
                    <option value="Extranjero">Extranjero</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1" htmlFor="example-email">
                    Fecha de nacimiento
                  </label>
                  <input
                    type="date"
                    className="form-input"
                    name="fechanacimiento"
                    value={Solicitantes.fechanacimiento}
                    onChange={actualizarSolicitantes}
                  />
                </div>

                <div>
                  <label className="mb-1" htmlFor="example-email">
                    Telefono de contacto
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    name="telefono"
                    value={Solicitantes.telefono}
                    onChange={actualizarSolicitantes}
                  />
                </div>

                <div className="lg:col-span-2">
                  <label className="mb-1" htmlFor="example-email">
                    Comunidad
                  </label>
                  <select
                    className="form-select"
                    name="id_comunidad"
                    value={Solicitantes.id_comunidad}
                    onChange={actualizarSolicitantes}
                  >
                    <option value=""></option>
                    {response.map((item) => (
                      <option key={item.id} value={String(item.id)}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-2">
                  <label className="mb-1" htmlFor="example-email">
                    Tipo de petición
                  </label>
                  <Select
                    isMulti
                    isSearchable
                    value={selectedOption}
                    onChange={handleChange}
                    options={options}
                  />
                </div>

                <div className="lg:col-span-2">
                  <label className="mb-1" htmlFor="example-email">
                    Dirección detallada
                  </label>
                  <textarea
                    className="form-input"
                    rows={3}
                    name="direccion"
                    value={Solicitantes.direccion}
                    onChange={actualizarSolicitantes}
                  />
                </div>

                <div>
                  <label className="mb-1" htmlFor="example-fileinput">
                    Imagen de la Cédula
                  </label>
                  <input
                    type="file"
                    className="form-input border"
                    name="imagen_cedula"
                    onChange={handleFileCedulaChange}
                  />
                </div>

                <div className="mb-6">
                  <label className="mb-1" htmlFor="example-fileinput">
                    Imagen de la Nota
                  </label>
                  <input
                    type="file"
                    className="form-input border"
                    name="imagen_nota"
                    onChange={handleFileNotaChange}
                  />
                </div>
              </div>

              <div className="flex sm:justify-end gap-2 items-center print:hidden">
                <button type="submit" className="btn bg-primary text-white">
                  {btnGrabar ? "Grabando..." : "Grabar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddSolicitud;
