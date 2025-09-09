import { useState, useContext } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
//import ReactToPrint from "react-to-print";
import * as encuestasService from "../../services/encuestas.services";
import { useJuntas } from "../../hooks/useJuntas";
import useNotify from "../../hooks/useNotify";
//import { Solicitantes } from "./components/Solicitantes";

import { useNavigate } from "react-router-dom";
import { CRMContext } from "../../context/CRMContext";
import Spinners from "../../components/Spinners";
import { downloadToExcel } from "../../lib/xlsx";

const schema = z.object({
  junta_id: z.string().min(1, { message: "La junta comunal es obligatoria" }),
});

type FormFields = z.infer<typeof schema>;

const isValid = true; // This variable is not used in the current code, but it can be used to control the disabled state of the select input

const Reporte = () => {
  const navigate = useNavigate();
  const [auth, guardarAuth] = useContext<any>(CRMContext);
  const { notifyLoading, notifyLoadingUpdate, notifyError } = useNotify();
  const { response, error, message, isLoading, refreshData, setRefreshData } =
    useJuntas();
  if (!auth.auth) {
    navigate("/login");
  }

  const [loading, setLoading] = useState(false);

  const [selectedOption, setSelectedOption] = useState(String(auth.junta_id));

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(String(e.target.value));
  };

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {
      junta_id: String(auth.junta_id),
    },
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormFields> = async (criterio) => {
    const toastId = notifyLoading("Descargando...");
    try {
      //console.log(criterio)

      const { data } = await encuestasService.getReportessm(criterio.junta_id);

      if (data.success) {
        downloadToExcel(data.data);
        notifyLoadingUpdate(toastId, "Descargando archivo", "success");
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
      {loading ? (
        <>
          <Spinners />
        </>
      ) : (
        <>
          <div className="flex justify-center mb-5">
            <div className="card lg:min-w-[700px]">
              <div className="p-4">
                <div className="flex justify-between items-center">
                  <h4 className="card-title mb-1">Reporte de mobiliarios y Servicios</h4>
                </div>
                <div className="pt-5">
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-3">
                      <select
                        className="form-select"
                        {...register("junta_id")}
                        onChange={handleChange}
                        value={selectedOption}
                        disabled={auth.rol === "Super" ? false : true}
                      >
                        <option value="">-- Junta Comunal --</option>
                        {response.map((item) => (
                          <option key={item.id} value={String(item.id)}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                      {errors.junta_id && (
                        <p className="text-danger">{errors.junta_id.message}</p>
                      )}
                    </div>

                    <div className="flex justify-end items-center gap-2 pt-3 border-t dark:border-slate-700">
                      <button
                        type="submit"
                        className="btn bg-primary text-white"
                      >
                        Buscar
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Reporte;
