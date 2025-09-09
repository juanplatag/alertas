import { useContext } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { encrypta } from "../../utils/crypto";
import * as AuthServices from "../../services/auth.services";
import { CRMContext } from "../../context/CRMContext";

const schema = z.object({
  email: z
    .string()
    .min(1, "El correo es obligatorio")
    .email("El correo es invalido"),
  password: z.string().min(6, { message: "El campo debe tener 6 caracteres" }),
  remember: z.boolean(),
});

type FormFields = z.infer<typeof schema>;

const Login = () => {
  const navigate = useNavigate();
  const [auth, guardarAuth] = useContext<any>(CRMContext);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormFields> = async (criterio) => {
    try {
      await delete criterio.remember;
      const { data } = await AuthServices.loginAuth(criterio);

      if (data.success) {
        const datosEncriptados = await JSON.stringify(data.data);
        const User = await encrypta(datosEncriptados);
        const TokenData = await encrypta(data.token);

        await localStorage.setItem("userMuestra", User);
        await localStorage.setItem("tokenMuestra", TokenData);

        await guardarAuth({
          token: data.token,
          auth: true,
          user: datosEncriptados,
          rol: data.data.rol,
          user_id: data.data.id,
        });

        navigate("/");
      } else {
        Swal.fire({
          icon: "warning",
          title: "",
          text: data.message,
          confirmButtonColor: "#3085d6",
        });
      }
    } catch (error: any) {
      Swal.fire({
        icon: "warning",
        title: "",
        text: error.response?.data?.message || "Información incorrecta",
        confirmButtonColor: "#3085d6",
      });
    }
  };

  return (
    <div className="flex h-screen">
      {/* Columna izquierda: login */}
      <div className="bg-white lg:max-w-[480px] z-10 p-12 w-full h-full border-t-[3px] border-primary dark:bg-gray-800">
        <div className="flex flex-col h-full gap-4">
          <div className="mb-8 text-center lg:text-start">
            <a href="#" className="flex justify-center lg:justify-start">
              <img src="assets/images/logo.png" height="50" width="400" />
            </a>
          </div>
          <div className="my-auto">
            <h4 className="text-dark/70 text-lg font-semibold dark:text-light/80 mb-2">
              Iniciar sesión
            </h4>
            <p className="text-gray-400 mb-9">
              Ingrese su dirección de correo electrónico y contraseña para
              acceder a la cuenta.
            </p>
            {/* form */}
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-6 space-y-2">
                <label
                  htmlFor="emailaddress"
                  className="font-semibold text-gray-500"
                >
                  Dirección de correo electrónico
                </label>
                <input
                  {...register("email")}
                  className="form-input"
                  type="email"
                  name="email"
                  placeholder="Enter email"
                />
                {errors.email && (
                  <p className="text-danger">{errors.email.message}</p>
                )}
              </div>

              <div className="mb-6 space-y-2">
                <div className="flex items-center">
                  <input
                    {...register("password")}
                    type="password"
                    className="form-input rounded-e-none"
                    name="password"
                    autoComplete="off"
                    placeholder="Enter your password"
                  />
                  <span className="px-3 py-1 border rounded-e-md -ms-px dark:border-white/10">
                    <i className="ri-eye-line text-lg" />
                  </span>
                  {errors.password && (
                    <p className="text-danger">{errors.password.message}</p>
                  )}
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-center">
                  <input
                    {...register("remember")}
                    type="checkbox"
                    className="form-checkbox rounded text-primary"
                    name="remember"
                    id="checkbox-signin"
                  />
                  <label
                    className="ms-2 text-sm font-medium"
                    htmlFor="checkbox-signin"
                  >
                    Remember me
                  </label>
                </div>
              </div>

              <div className=" text-center">
                <button
                  disabled={isSubmitting}
                  className="btn bg-primary text-white w-full"
                  type="submit"
                >
                  <i className="ri-login-box-line me-1" />
                  {isSubmitting ? "Cargando..." : "Ingresar"}
                </button>
              </div>
            </form>
            {/* end form*/}
          </div>
        </div>
      </div>

      {/* Columna derecha: imagen */}
      <div className="hidden lg:flex flex-1">
        <img
          src="/assets/images/bg-auth.png"
          alt="Auth background"
          className="w-full h-full object-cover object-right"
        />
      </div>
    </div>
  );
};

export default Login;
