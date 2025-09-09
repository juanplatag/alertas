import { useEffect, useState, useContext, ChangeEvent, FormEvent } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import * as ComunidadesService from "../../../services/comunidades.services";
import useNotify from "../../../hooks/useNotify";
import { CRMContext } from "../../../context/CRMContext";
import { useCorregimientos } from "../../../hooks/useCorregimientos";

interface FormProps {
  onCancel: () => void;
  refrescar: () => void;
}

const schema = z.object({
  nombre: z.string().min(3, "El campo debe tener 4 caracteres"),
  corregimiento_id: z.string().min(1, { message: "El corregimiento es obligatorio" }),
});

type FormFields = z.infer<typeof schema>;

export const FormAdd = ({ onCancel, refrescar }: FormProps) => {
  const { notifyLoading, notifyLoadingUpdate, notifyError } = useNotify();
  const [auth, guardarAuth] = useContext<any>(CRMContext);

  const { response, error, message, isLoading, refreshData, setRefreshData } =
    useCorregimientos(auth.junta_id);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {
      nombre: "",
      corregimiento_id: "",
    },
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormFields> = async (criterio) => {
    const toastId = notifyLoading("Salvando...");
    try {
      criterio.junta_id = auth.junta_id;
      const { data } = await ComunidadesService.create(criterio);

      notifyLoadingUpdate(toastId, "Registro guardado", "success");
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
        <div className="mb-6">
          <select className="form-select" {...register("corregimiento_id")}>
            <option value="">-- Corregimientos --</option>
            {response.map((item) => (
              <option key={item.id} value={String(item.id)}>
                {item.nombre}
              </option>
            ))}
          </select>
          {errors.corregimiento_id && (
            <p className="text-danger">{errors.corregimiento_id.message}</p>
          )}
        </div>

        <div className="mb-2">
          <input
            {...register("nombre")}
            type="text"
            placeholder="Nombre de comunidad"
            className="form-input"
            name="nombre"
            id="First_Name"
          />
          {errors.nombre && (
            <p className="text-danger">{errors.nombre.message}</p>
          )}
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
