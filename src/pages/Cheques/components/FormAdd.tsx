import { useEffect, useState, useContext, ChangeEvent, FormEvent } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import * as ChequesService from "../../../services/cheques.services";
import useNotify from "../../../hooks/useNotify";
import { CRMContext } from "../../../context/CRMContext";

interface FormProps {
  onCancel: () => void;
  refrescar: () => void;
}

/*const PositiveNumberSchema = z.number().refine(n => n > 0, {
  // Return the error message here
  message: "Number must be positive"
});*/

const schema = z.object({
  cheque: z.string().min(3, "El campo debe tener 4 caracteres"),
  monto:z
  .number()
  .min(0.01, 'El precio debe ser un número decimal positivo mayor a 0'),
  //.refine(value => value === value && value % 1 !== 0, 'Debe ser un número decimal'),
  fechacheque: z.string().date(),
  cedula: z.string().min(3, "El campo debe tener 4 caracteres"),
  beneficiario: z.string().min(3, "El campo debe tener 4 caracteres"),
  destinatario: z.string().min(3, "El campo debe tener 4 caracteres"),
  partida: z.string().min(3, "El campo debe tener 4 caracteres"),
  ctabancaria: z.string().min(3, "El campo debe tener 4 caracteres"),
});



type FormFields = z.infer<typeof schema>;

export const FormAdd = ({ onCancel, refrescar }: FormProps) => {
  const { notifyLoading, notifyLoadingUpdate, notifyError } = useNotify();
  const [auth, guardarAuth] = useContext<any>(CRMContext);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {
      cheque: "",
      fechacheque: "",
      monto: 0,
      cedula: "",
      beneficiario: "",
      destinatario: "",
      partida: "",
      ctabancaria: "",
    },
    resolver: zodResolver(schema),
  });


  const onSubmit: SubmitHandler<FormFields> = async (criterio) => {
    const toastId = notifyLoading("Salvando...");
    try {
      let dataAdd = criterio;
      dataAdd.junta_id = auth.junta_id;
      const { data } = await ChequesService.create(dataAdd);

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
        <div className="mb-2">
          <input
            {...register("cheque")}
            type="text"
            placeholder="Número de cheque"
            className="form-input"
            id="cheque"
          />
          {errors.cheque && (
            <p className="text-danger">{errors.cheque.message}</p>
          )}
        </div>

        <div className="mb-2">
          <input
            {...register("monto", { valueAsNumber: true })}
            type="number"
            step="0.01"
            placeholder="Monto"
            className="form-input"
            id="monto"
          />
          {errors.monto && (
            <p className="text-danger">{errors.monto.message}</p>
          )}
        </div>

        <div className="mb-2">
          <input
            {...register("fechacheque")}
            type="date"
            placeholder="Fecha de cheque"
            className="form-input"
            id="fechacheque"
          />
          {errors.fechacheque && (
            <p className="text-danger">{errors.fechacheque.message}</p>
          )}
        </div>

        <div className="mb-2">
          <input
            {...register("cedula")}
            type="text"
            placeholder="Número de cedula o RUC"
            className="form-input"
            id="cedula"
          />
          {errors.cedula && (
            <p className="text-danger">{errors.cedula.message}</p>
          )}
        </div>

        <div className="mb-2">
          <textarea
            {...register("beneficiario")}
            rows={3}
            placeholder="Beneficiario"
            className="form-input"
            id="beneficiario"
          />
          {errors.beneficiario && (
            <p className="text-danger">{errors.beneficiario.message}</p>
          )}
        </div>

        <div className="mb-2">
          <textarea
            {...register("destinatario")}
            rows={3}
            placeholder="Destinatario"
            className="form-input"
            id="destinatario"
          />
          {errors.destinatario && (
            <p className="text-danger">{errors.destinatario.message}</p>
          )}
        </div>

        <div className="mb-2">
          <input
            {...register("partida")}
            type="text"
            placeholder="Partida"
            className="form-input"
            id="partida"
          />
          {errors.partida && (
            <p className="text-danger">{errors.partida.message}</p>
          )}
        </div>

        <div className="mb-2">
          <input
            {...register("ctabancaria")}
            type="text"
            placeholder="Cuenta bancaria"
            className="form-input"
            id="ctabancaria"
          />
          {errors.ctabancaria && (
            <p className="text-danger">{errors.ctabancaria.message}</p>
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
