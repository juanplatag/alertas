import { useState, FormEvent } from "react";
import Select from "react-select";
import * as mobiliario from "../../../services/mobiliario.services";

interface OptionType {
  value: string;
  label: string;
}

const options = [
  { value: "Refrigeradora", label: "Refrigeradora" },
  { value: "Estufa", label: "Estufa" },
  {
    value: "Cama para todos los miembros",
    label: "Cama para todos los miembros",
  },
  { value: "Televisor", label: "Televisor" },
  { value: "Lavadora", label: "Lavadora" },
  { value: "Computadora o Laptop", label: "Computadora o Laptop" },
];

const Mobiliario = ({
  Encuestas,
  junta_id,
  setbtnMobiliarioVisible,
  btnMobiliarioVisible,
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

    detallePedidos.forEach(async (item) => {
      //detallePedidos.forEach(item => {
      const criterio = {
        encuesta_id: item.encuesta_id,
        tipo_mobiliario: item.tipo_servicio,
        junta_id: item.junta_id,
      };
      const data = await mobiliario.create(criterio);
    });
    setbtnMobiliarioVisible(false);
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
            <h4 className="card-title mb-1">Mobiliarios</h4>
          </div>
          {/* Viviendas */}
          <div className="pt-5">
            <form onSubmit={validarCriterio}>
              <div className="mb-3">
                <label className="mb-1" htmlFor="example-email">
                  Mobiliarios
                </label>
                <Select
                  isMulti
                  isSearchable
                  value={selectedOption}
                  onChange={handleChange}
                  options={options}
                />
              </div>

              {btnMobiliarioVisible && (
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

export default Mobiliario;
