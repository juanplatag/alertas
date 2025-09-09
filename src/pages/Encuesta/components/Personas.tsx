import { useState, useEffect, useContext } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import Swal from "sweetalert2";
import useNotify from "../../../hooks/useNotify";
import * as personaService from "../../../services/persona.services";

const schema = z.object({
  cedula: z.string().min(1, { message: "La cedula obligatoria" }),
  nombre: z.string().min(3, { message: "El nombre completo es obligatorio" }),
  telefono: z.string().min(1, { message: "El telefono es obligatorio" }),
  fechanacimiento: z
    .string()
    .min(1, { message: "la fecha de nacimiento es obligatorio" }),
  sexo: z.string().min(1, { message: "El sexo es obligatorio" }),
  estado_civil: z.string().min(1, { message: "Estado civil es obligatorio" }),
  tipo_ocupacion: z
    .string()
    .min(1, { message: "Tipo de ocupacion es obligatorio" }),
  estudia_actualmente: z
    .string()
    .min(1, { message: "Estudia actualmente es obligatorio" }),
  tiene_beca: z.string().min(1, { message: "Tiene beca es obligatorio" }),
  nivel_educativo: z
    .string()
    .min(1, { message: "Nivel educativo es obligatorio" }),
  tipo_seguro: z.string().min(1, { message: "Tipo de seguro es obligatorio" }),
  tipo_atencion_medica: z
    .string()
    .min(1, { message: "Atención medica es obligatorio" }),
  tipo_participacion: z
    .string()
    .min(1, { message: "Tipo de participación es obligatorio" }),
});

type FormFields = z.infer<typeof schema>;

const Personas = ({
  Encuestas,
  junta_id,
  setServiciosBasicos,
  setMobiliario,
}) => {
  const { notifyLoading, notifyLoadingUpdate, notifyError } = useNotify();

  const [btnBuscar, SetbtnBuscar] = useState(false);
  const [btnGrabar, SetbtnGrabar] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {
      cedula: "",
      nombre: "",
      telefono: "",
      fechanacimiento: "",
      sexo: "",
      estado_civil: "",
      tipo_ocupacion: "",
      estudia_actualmente: "",
      tiene_beca: "",
      nivel_educativo: "",
      tipo_seguro: "",
      tipo_atencion_medica: "",
      tipo_participacion: "",
    },
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormFields> = async (criterio) => {
    const toastId = notifyLoading("Salvando...");
    try {
      // criterio.user_id = auth.user.id;
      criterio.encuesta_id = Encuestas.id;
      criterio.junta_id = junta_id;
      const { data } = await personaService.create(criterio);

      if (data.success) {
        reset();
        setServiciosBasicos(true);
        setMobiliario(true);
        notifyLoadingUpdate(toastId, "Registro guardado", "success");
      } else {
        //   notifyLoadingUpdate(toastId, `${data.message}`, 'error')
      }
      //console.log(data);
    } catch (error) {
      setError("root", {
        message: "xx",
      });
    }
  };

  const fetchPadron = async () => {
    const cedula = getValues("cedula");
    const url = `https://admin.monicomu.com/api/buscarcedula/${cedula}`;

    try {
      SetbtnBuscar(true);
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const json = await response.json();
      const sexo = json.data[0].sexo === "M" ? "Masculino" : "Femenino";

      setValue("nombre", json.data[0].nombre);
      setValue("sexo", sexo);
      setValue("fechanacimiento", json.data[0].fecha_nac);
    } catch (error) {
      SetbtnBuscar(false);
      setValue("nombre", "");
      setValue("sexo", "");
      setValue("fechanacimiento", "");
      console.error(error.message);
      Swal.fire({
        icon: "warning",
        title: "",
        text: "Cédula no existe en el padron electoral...Complete los datos del formulario",
        confirmButtonColor: "#3085d6",
      });
    }
  };

  return (
    <>
      <div className="card">
        <div className="p-6">
          <div className="flex justify-between items-center">
            <h4 className="card-title mb-1">Personas</h4>
          </div>
          {/* Viviendas */}
          <div className="pt-5">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="flex items-center gap-2 mb-3">
                <input
                  {...register("cedula")}
                  className="form-input"
                  type="text"
                  placeholder="Cédula"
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
                {errors.cedula && (
                  <p className="text-danger">{errors.cedula.message}</p>
                )}
              </div>

              <div className="mb-3">
                <input
                  {...register("nombre")}
                  type="text"
                  className="form-input"
                  placeholder="Nombre y Apellido"
                />
                {errors.nombre && (
                  <p className="text-danger">{errors.nombre.message}</p>
                )}
              </div>

              <div className="mb-3">
                <input
                  {...register("telefono")}
                  type="text"
                  className="form-input"
                  placeholder="Telefono"
                />
                {errors.telefono && (
                  <p className="text-danger">{errors.telefono.message}</p>
                )}
              </div>

              <div className="mb-3">
                <select className="form-input" {...register("sexo")}>
                  <option value="">Sexo</option>
                  <option value="Masculino">Masculino</option>
                  <option value="Femenino">Femenino</option>
                </select>
                {errors.sexo && (
                  <p className="text-danger">{errors.sexo.message}</p>
                )}
              </div>
              <div className="mb-3">
                <input
                  {...register("fechanacimiento")}
                  type="date"
                  className="form-input"
                  placeholder="Fecha de nacimiento"
                />
                {errors.fechanacimiento && (
                  <p className="text-danger">
                    {errors.fechanacimiento.message}
                  </p>
                )}
              </div>
              <div className="mb-3">
                <select className="form-input" {...register("estado_civil")}>
                  <option value="">Estado civil</option>
                  <option value="Casado(a)">Casado(a)</option>
                  <option value="Soltero(a)">Soltero(a)</option>
                </select>
                {errors.estado_civil && (
                  <p className="text-danger">{errors.estado_civil.message}</p>
                )}
              </div>
              <div className="mb-3">
                <select
                  className="form-input"
                  {...register("estudia_actualmente")}
                >
                  <option value="">Estudia</option>
                  <option value="Si">Si</option>
                  <option value="No">No</option>
                </select>
                {errors.estudia_actualmente && (
                  <p className="text-danger">
                    {errors.estudia_actualmente.message}
                  </p>
                )}
              </div>
              <div className="mb-3">
                <select className="form-input" {...register("tiene_beca")}>
                  <option value="">Tiene Beca</option>
                  <option value="Si">Si</option>
                  <option value="No">No</option>
                </select>
                {errors.tiene_beca && (
                  <p className="text-danger">{errors.tiene_beca.message}</p>
                )}
              </div>
              <div className="mb-3">
                <select className="form-input" {...register("nivel_educativo")}>
                  <option value="">Nivel academico</option>
                  <option value="Primaria">Primaria</option>
                  <option value="Secundaria">Secundaria</option>
                  <option value="Universitario">Universitario</option>
                  <option value="Postgrado / Maestria">
                    Postgrado / Maestria
                  </option>
                  <option value="Doctorado">Doctorado</option>
                  <option value="Ninguno">Ninguno</option>
                </select>
                {errors.nivel_educativo && (
                  <p className="text-danger">
                    {errors.nivel_educativo.message}
                  </p>
                )}
              </div>
              <div className="mb-3">
                <select className="form-input" {...register("tipo_ocupacion")}>
                  <option value="">Tipo de Ocupacion</option>
                  <option value="Empleado público">Empleado público</option>
                  <option value="Empleado privado">Empleado privado</option>
                  <option value="Emprendedor / Independiente">
                    Emprendedor / Independiente
                  </option>
                  <option value="Ama de casa">Ama de casa</option>
                  <option value="Jubilado(a)">Jubilado(a)</option>
                  <option value="Desempleado(a)">Desempleado(a)</option>
                  <option value="Otros">Otros</option>
                </select>
                {errors.tipo_ocupacion && (
                  <p className="text-danger">{errors.tipo_ocupacion.message}</p>
                )}
              </div>
              <div className="mb-3">
                <div className="mb-3">
                  <select className="form-input" {...register("tipo_seguro")}>
                    <option value="">Tipo de seguro</option>
                    <option value="Seguro social">Seguro social</option>
                    <option value="Seguro privado">Seguro privado</option>
                    <option value="Ninguno">Ninguno</option>
                  </select>
                  {errors.tipo_seguro && (
                    <p className="text-danger">{errors.tipo_seguro.message}</p>
                  )}
                </div>
                <div className="mb-3">
                  <div className="mb-3">
                    <select
                      className="form-input"
                      {...register("tipo_atencion_medica")}
                    >
                      <option value="">Tipo de atención medica</option>
                      <option value="Pública">Pública</option>
                      <option value="Privado">Privado</option>
                      <option value="Ninguno">Ninguno</option>
                    </select>
                    {errors.tipo_atencion_medica && (
                      <p className="text-danger">
                        {errors.tipo_atencion_medica.message}
                      </p>
                    )}
                  </div>
                  <div className="mb-3">
                    <select
                      className="form-input"
                      {...register("tipo_participacion")}
                    >
                      <option value="">Participación Social</option>
                      <option value="Comunitaria">Comunitaria</option>
                      <option value="Religiosa">Religiosa</option>
                      <option value="Ninguna">Ninguna</option>
                    </select>
                    {errors.tipo_participacion && (
                      <p className="text-danger">
                        {errors.tipo_participacion.message}
                      </p>
                    )}
                  </div>
                  <button
                    disabled={isSubmitting}
                    className="btn btn-sm bg-primary text-white"
                    type="submit"
                  >
                    {isSubmitting ? "Loading..." : "Grabar"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Personas;
