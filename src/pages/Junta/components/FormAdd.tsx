import {  useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import * as JuntasService from "../../../services/juntas.services";
import useNotify from "../../../hooks/useNotify";

interface FormProps {
  onCancel: () => void;
  refrescar: () => void;
}

const schema = z.object({
  name: z.string().min(3, "El campo debe tener 4 caracteres"),
  status: z.enum(["Activo", "Inactivo"]),
});

type FormFields = z.infer<typeof schema>;

export const FormAdd = ({ onCancel, refrescar }: FormProps) => {
  const { notifyLoading, notifyLoadingUpdate, notifyError } = useNotify();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {
      name: "",
      status: "Activo",
    },
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormFields> = async (criterio) => {
    const toastId = notifyLoading("Salvando...");
    try {

      const { data } = await JuntasService.create(criterio);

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


  const handleFileHeaderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files) {
      SetImagenes({
        ...Imagenes,
        imagen_header: e.target.files[0],
      });
    }
  };


  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-2 pb-3">
          <input
            {...register("name")}
            type="text"
            placeholder="Nombre de Junta"
            className="form-input"
            name="name"
            id="First_Name"
          />
          {errors.name && <p className="text-danger">{errors.name.message}</p>}
        </div>

        <div className="mb-6">
          <select className="form-select" {...register("status")}>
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
