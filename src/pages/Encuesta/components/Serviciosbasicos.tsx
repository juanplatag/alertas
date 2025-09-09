import { useState, FormEvent } from "react";
import Select from "react-select";
import * as serviciobasico from "../../../services/serviciobasico.services";

interface OptionType {
  value: string;
  label: string;
}

const options = [
  { value: "Agua", label: "Agua" },
  { value: "Energia electrica", label: "Energia electrica" },
  { value: "Alcantarillado", label: "Alcantarillado" },
  { value: "Recolección de basura", label: "Recolección de basura" },
  { value: "Internet", label: "Internet" },
  { value: "Red movil", label: "Red movil" },
];

const Serviciosbasicos = ({
  Encuestas,
  junta_id,
  setbtnServiciosVisible,
  btnServiciosVisible,
}) => {
  const [btnGrabar, SetbtnGrabar] = useState(false);
  const [selectedOption, setSelectedOption] = useState<OptionType | null>(null);

  const validarCriterio = async (e: FormEvent): void => {
    e.preventDefault();
    //console.log(selectedOption);
    const detallePedidos = await selectedOption.map((item: any) => ({
      encuesta_id: Encuestas.id,
      tipo_servicio: item.value,
      junta_id: junta_id,
    }));
   // console.log(selectedOption);
    detallePedidos.forEach(async (item) => {
      //detallePedidos.forEach(item => {
      const criterio = {
        encuesta_id: item.encuesta_id,
        tipo_servicio: item.tipo_servicio,
        junta_id: item.junta_id,
      };
      const data = await serviciobasico.create(criterio);
    });
    setbtnServiciosVisible(false);
  };

  const handleChange = (selected: OptionType[] | null) => {
    if (selected === null || selected.length == 0) {
      setSelectedOption(null);
    } else {
      setSelectedOption(selected);
    }
  };

  return (
    <>
      <div className="card">
        <div className="p-6">
          <div className="flex justify-between items-center">
            <h4 className="card-title mb-1">Servicios básicos</h4>
          </div>
          {/* Viviendas */}
          <div className="pt-5">
            <form onSubmit={validarCriterio}>
              <div className="mb-3">
                <label className="mb-1" htmlFor="example-email">
                  Servicios básicos
                </label>
                <Select
                  isMulti
                  isSearchable
                  value={selectedOption}
                  onChange={handleChange}
                  options={options}
                />
              </div>

              {btnServiciosVisible && (
                <button type="submit" className="btn bg-primary text-white">
                  {btnGrabar ? "Grabando..." : "Grabar"}
                </button>
              )}
              {/* end button */}
            </form>{" "}
            {/* end form */}
          </div>
          {/* Fin Encuestas */}
        </div>
      </div>
    </>
  );
};

export default Serviciosbasicos;
