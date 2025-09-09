import { useState, useEffect, ChangeEvent, useContext } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import * as metricaService from "../../../services/metrica.services";
import { useTipologia } from "../../../hooks/useTipologia";
import useNotify from "../../../hooks/useNotify";
import { CRMContext } from "../../../context/CRMContext";

//import { useAuthStore } from '../../../stores';
//  {/* disabled={auth.rol === "Super" ? false : true}*/}

interface FormProps {
  onCancel: () => void;
  refrescar: () => void;
}

const schema = z.object({
  id_tipologia: z.string().min(1, { message: "La tipología es obligatoria" }),
  nombre: z.string().min(3, { message: "El campo debe tener 4 caracteres" }),
  operador: z.string().min(1, { message: "El operador es obligatorio" }),
  umbral: z.string().min(3, { message: "El campo debe tener 4 caracteres" }),
  valor: z
    .string()
    .min(1, "El precio es requerido")
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: "Debe ser un número decimal válido mayor a 0"
    })
    .transform((val) => parseFloat(val)),
  estatus: z.enum(["Activo", "Inactivo"]),
});

type FormFields = z.infer<typeof schema>;

export const FormAdd = ({ onCancel, refrescar }: any) => {
  // const User = useAuthStore( state => state.user );
  const [auth, guardarAuth] = useContext<any>(CRMContext);
  const [response2, setResponse2]   = useState([])
  const { notifyLoading, notifyLoadingUpdate, notifyError } = useNotify();
 const { response } =  useTipologia();
 

 // const { response2 } = useSupervisor(auth.junta_id);
  // console.log(response)
        const [selectedOption, setSelectedOption] = useState("");


      /*  const [selectedOption, setSelectedOption] = useState(
          auth.rol === "Super" ? "" : String(auth.junta_id)
      );*/

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {
     id_tipologia: "",
     nombre: "",
     operador: "",
     umbral: "",
     valor: "",
     estatus: "Activo",
    },
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormFields> = async (criterio) => {
    const toastId = notifyLoading("Salvando...");
    try {

      console.log(criterio)
      const { data } = await metricaService.create(criterio);

      if (data.success) {
        // notifyLoadingUpdate(toastId, 'Registro guardado', 'success')
        onCancel();
        refrescar();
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

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(String(e.target.value));
   // console.log(e.target.value);
   // const id = parseInt(e.target.value);

  };


  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
         <div className="mb-6">
          <select className="form-select" 
             {...register("id_tipologia")} 
             value={selectedOption}
             onChange={handleChange}
          >
            <option value="">-- Tipología --</option>
            {response.map((item) => (
              <option key={item.id_tipologia} value={String(item.id_tipologia)}>
                {item.nombre}
              </option>
            ))}
          </select>
          {errors.id_tipologia && (
            <p className="text-danger">{errors.id_tipologia.message}</p>
          )}
        </div>

        <div className="mb-2 pb-3">
          <input
            {...register("nombre")}
            type="text"
            placeholder="Descripción de la métrica"
            className="form-input"
            name="nombre"
            id="First_Name"
          />
          {errors.nombre && <p className="text-danger">{errors.nombre.message}</p>}
        </div>

        <div className="mb-6">
          <select className="form-select" {...register("operador")}>
              <option value="">Operador</option>
              <option value=">">&gt;</option>
              <option value="<">&lt;</option>
              <option value="excede">excede</option>
          </select>
        </div>

        <div className="mb-2 pb-3">
          <input
            {...register("umbral")}
            type="text"
            placeholder="Descripción del umbral"
            className="form-input"
            name="umbral"
            id="First_Name"
          />
          {errors.umbral && <p className="text-danger">{errors.umbral.message}</p>}
        </div>

        <div className="mb-2 pb-3">
          <input
            {...register("valor")}
            className="form-input"
            id="valor"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
          />
          {errors.valor && <p className="text-danger">{errors.valor.message}</p>}
        </div>


        <div className="mb-6">
          <select className="form-select" {...register("estatus")}>
            <option value="Activo">Activo</option>
            <option value="Inactivo">Inactivo</option>
          </select>
        </div>

        <div className="flex justify-end items-center gap-2 pt-3 border-t dark:border-slate-700">
          <button
            className="btn btn-sm bg-secondary text-white"
            onClick={onCancel}
          >
            Salir
          </button>

          <button
            disabled={isSubmitting}
            className="btn btn-sm bg-primary text-white"
            type="submit"
          >
            {isSubmitting ? "Loading..." : "Grabar"}
          </button>
        </div>
      </form>
    </>
  );
};
