import { useState, useEffect, ChangeEvent, useContext } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import * as userService from "../../../services/users.services";
import useNotify from "../../../hooks/useNotify";
import { CRMContext } from "../../../context/CRMContext";


interface FormProps {
  onCancel: () => void;
  refrescar: () => void;
}

const schema = z.object({
  name: z.string().min(3, { message: "El campo debe tener 4 caracteres" }),
  email: z
    .string()
    .min(1, "El correo es obligatorio")
    .email("El correo es invalido"),
  password: z.string().min(8, { message: "El campo debe tener 8 caracteres" }),
  status: z.enum(["Activo", "Inactivo"]),
  rol: z.enum(["Admin", "Users"]),
});

type FormFields = z.infer<typeof schema>;

export const FormAdd = ({ onCancel, refrescar }: any) => {
  // const User = useAuthStore( state => state.user );
  const [auth, guardarAuth] = useContext<any>(CRMContext);
  const [response2, setResponse2]   = useState([])
  const { notifyLoading, notifyLoadingUpdate, notifyError } = useNotify();
 

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      status: "Activo",
      rol: "Users",
    },
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormFields> = async (criterio) => {
    const toastId = notifyLoading("Salvando...");
    try {
     
      const { data } = await userService.create(criterio);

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

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-2 pb-3">
          <input
            {...register("name")}
            type="text"
            placeholder="Nombre completo"
            className="form-input"
            name="name"
            id="First_Name"
          />
          {errors.name && <p className="text-danger">{errors.name.message}</p>}
        </div>

        <div className="mb-2">
          <input
            {...register("email")}
            type="text"
            placeholder="Correo"
            className="form-input"
            name="email"
            id="email"
          />
          {errors.email && (
            <p className="text-danger">{errors.email.message}</p>
          )}
        </div>

        <div className="mb-2">
          <input
            {...register("password")}
            type="text"
            placeholder="Password"
            className="form-input"
            name="password"
            id="password"
          />
          {errors.password && (
            <p className="text-danger">{errors.password.message}</p>
          )}
        </div>

        <div className="mb-6">
          <select className="form-select" {...register("rol")}>
            <option value="Admin">Admin</option>
            <option value="Users">Users</option>
          </select>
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
