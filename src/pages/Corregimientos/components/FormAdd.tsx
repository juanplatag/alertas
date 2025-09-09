import {  useState,useContext } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import * as corregimientosService from "../../../services/corregimientos.services";
import useNotify from "../../../hooks/useNotify";
import { CRMContext } from "../../../context/CRMContext";

interface FormProps {
  onCancel: () => void;
  refrescar: () => void;
}

const schema = z.object({
  nombre: z.string().min(3, "El campo debe tener 4 caracteres"),
});

type FormFields = z.infer<typeof schema>;

export const FormAdd = ({ onCancel, refrescar }: FormProps) => {
  const [auth, guardarAuth] = useContext<any>(CRMContext);
  const { notifyLoading, notifyLoadingUpdate, notifyError } = useNotify();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {
      nombre: "",
    },
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormFields> = async (criterio) => {
    const toastId = notifyLoading("Salvando...");
    try {

      criterio.junta_id = auth.junta_id
      const { data } = await corregimientosService.create(criterio);

      if (data.success) {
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



  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-2 pb-3">
          <input
            {...register("nombre")}
            type="text"
            placeholder="Nombre del corregimiento"
            className="form-input"
            name="nombre"
            id="First_Name"
          />
          {errors.nombre && <p className="text-danger">{errors.nombre.message}</p>}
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
