import { useState, useEffect } from "react";
import Select from 'react-select';
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import useNotify from "../../../hooks/useNotify";
import * as sectorService from "../../../services/sector.services";
import * as necesidadhogarService from "../../../services/necesidadhogar.services";
import * as PrioridadComunidadService from "../../../services/PrioridadComunidad.services";
import * as encuestasService from "../../../services/encuestas.services";

/*const options = [
  { value: 'apple', primaryLabel: 'Apple', secondaryLabel: 'Fruit' },
  { value: 'carrot', primaryLabel: 'Carrot', secondaryLabel: 'Vegetable' },
  { value: 'chicken', primaryLabel: 'Chicken', secondaryLabel: 'Protein' }
];
*/
interface OptionType {
  value: string;
  primaryLabel: string;
  secondaryLabel: string;
}

const MenuHeader = () => (
  <div style={{
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    padding: '8px 12px',
    fontWeight: 'bold',
    borderBottom: '1px solid #eee',
    backgroundColor: '#f5f5f5'
  }}>
    <div>Comunidad</div>
    <div>Sector</div>
  </div>
);

const formatOptionLabel = ({ primaryLabel, secondaryLabel }, { context }) => (
  <div style={{
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    padding: '8px 12px',
    alignItems: 'center'
  }}>
    <div>{primaryLabel}</div>
    <div style={{ color: '#666' }}>{secondaryLabel}</div>
  </div>
);

 const filterOptions = (candidate, input) => {
    if (!input) return true;
    
    const inputLower = input.toLowerCase();
    return (
      candidate.data.primaryLabel.toLowerCase().includes(inputLower) ||
      candidate.data.secondaryLabel.toLowerCase().includes(inputLower)
    );
  };

const schema = z.object({
  sector_id: z.string().min(1, { message: "La junta comunal es obligatoria" }),
  numero_vivienda: z
    .string()
    .min(1, { message: "El número de vivienda es obligatorio" }),
  ingreso_familiar: z
    .string()
    .min(1, { message: "El ingreso familia es obligatorio" }),
  personas_generan_ingresos: z
    .string()
    .min(1, { message: "Personas que generan ingresos es obligatorio" }),
  beneficio_estado: z
    .string()
    .min(1, { message: "El beneficiario es obligatorio" }),
  tipo_propiedad: z
    .string()
    .min(1, { message: "Tipo de propiedad es obligatorio" }),
  tipo_vivienda: z
    .string()
    .min(1, { message: "Tipo de vivienda es obligatorio" }),
  necesidadhogar_id: z
    .string()
    .min(1, { message: "Necesidades del hogar es obligatorio" }),
  prioridadcomunidad_id: z
    .string()
    .min(1, { message: "Prioridad de la comunidad es obligatorio" }),
});

type FormFields = z.infer<typeof schema>;

const Addencuesta = ({
  setPersonaVisible,
  ActualizaEstado,
  SetEncuestas,
  setbtnEncuentasVisible,
  btnEncuentasVisible,
  junta_id,
  user_id,
  supervisor_id
}) => {
  const { notifyLoading, notifyLoadingUpdate, notifyError } = useNotify();
  const [sectorResponse, SetSector] = useState([]);
  const [necesidadResponse, SetNecesidad] = useState([]);
  const [prioridadResponse, SetPrioridad] = useState([]);
  const [options, setOptions] = useState<OptionType[]>([]);

  // console.log("auth", auth.user.id);
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {
      sector_id: "",
      numero_vivienda: "",
      ingreso_familiar: "",
      personas_generan_ingresos: "",
      beneficio_estado: "",
      tipo_propiedad: "",
      tipo_vivienda: "",
      necesidadhogar_id: "",
      prioridadcomunidad_id: "",
    },
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormFields> = async (criterio) => {
    const toastId = notifyLoading("Salvando...");
    try {
     // console.log(criterio); 
      const numvivienda = String(criterio.numero_vivienda)
      criterio.user_id = user_id;
      criterio.supervisor_id = supervisor_id;
      criterio.junta_id = junta_id
      criterio = {
        ...criterio,
        numero_vivienda: numvivienda
      };
       
      //console.log(criterio); 
      const { data } = await encuestasService.create(criterio);
      
      if (data.success) {
        // notifyLoadingUpdate(toastId, 'Registro guardado', 'success')
        //  onCancel();
        // refrescar();
     //   console.log(data.data); 
        SetEncuestas(data.data);
        setPersonaVisible(true);
        setbtnEncuentasVisible(false);
        notifyLoadingUpdate(toastId, "Registro guardado", "success");
        
      } else {
        //   notifyLoadingUpdate(toastId, `${data.message}`, 'error')
      }
      //console.log(data);
    } catch (error) {
      //console.log(error);
      console.log('Server validation errors:', error.response?.data);
      console.log('Error details:', error.response?.data?.errors);
      console.log('Message:', error.response?.data?.message);
     /* setError("root", {
        message: "xx",
      });*/
    }
  };

  const SectorData = async () => {
    try {
      const { data } = await sectorService.getAllIdSector(junta_id);
            // Mapeamos los datos de la API para adaptarlos a react-select
      const fetchedOptions: OptionType[] = await data.data.map((item: any) => ({
        value: item.id, // Cambia según el esquema de tu API
        primaryLabel: item.nombrecomunidad, // Cambia según el esquema de tu API
        secondaryLabel: item.nombresector, // Cambia según el esquema de tu API
      }));
      setOptions(fetchedOptions);
     // await SetSector(data.data);
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  const NecesidadData = async () => {
    try {
      const { data } = await necesidadhogarService.getAllId(junta_id);
      await SetNecesidad(data.data);
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  const PrioridadData = async () => {
    try {
      const { data } = await PrioridadComunidadService.getAllId(junta_id);
      await SetPrioridad(data.data);
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  const nuevo = () => {
    reset();
    ActualizaEstado();
  };

  useEffect(() => {
    SectorData();
    NecesidadData();
    PrioridadData();
  }, []);

  // Registrar el campo (aunque no se use directamente en un input nativo)
  useEffect(() => {
    register('sector_id', { 
      required: 'Debes seleccionar el sector',
      validate: value => value !== "" || 'Selección inválida'
    });
  }, [register])

  const handleColorChange = (selectedOption:any) => {
    // Asegúrate de que setValue está actualizando correctamente
   // console.log("Selected option:", String(selectedOption.value));
    setValue('sector_id', String(selectedOption.value));
  };


  return (
    <>
      <div className="card">
        <div className="card-header flex justify-between items-center">
          <h4 className="card-title">Encuesta</h4>

          <div className="flex items-center gap-2">
            <button
              className="btn btn-sm bg-primary text-white"
              type="button"
              onClick={nuevo}
            >
              <span>Nueva encuenta</span>
            </button>
          </div>
        </div>



        <div className="p-6">
          <div className="pt-1">
            <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
  <Select
    options={options}
    onChange={handleColorChange}
    formatOptionLabel={formatOptionLabel}
    components={{
      MenuList: ({ children, ...props }) => (
        <div>
          <MenuHeader />
          <div {...props}>{children}</div>
        </div>
      )
    }}
    filterOption={filterOptions}
    getOptionLabel={option => option.primaryLabel}
    getOptionValue={option => option.value}
    placeholder="Selecciona la Comunidad y Sector..."
    styles={{
      option: (provided) => ({
        ...provided,
        padding: 0
      }),
      menu: (provided) => ({
        ...provided,
        padding: 0
      })
    }}
  />
  {errors.sector_id && (
                  <p className="text-danger">
                    {errors.sector_id.message}
                  </p>
                )}
          </div>


              <div className="mb-3">
                <input
                  {...register("numero_vivienda")}
                  type="text"
                  className="form-input"
                  name="numero_vivienda"
                  id="numero_vivienda"
                  placeholder="Número de vivienda"
                />
                {errors.numero_vivienda && (
                  <p className="text-danger">
                    {errors.numero_vivienda.message}
                  </p>
                )}
              </div>

              <div className="mb-3">
                <select
                  className="form-input"
                  {...register("beneficio_estado")}
                >
                  <option value="">Beneficio del estado</option>
                  <option value="Si">Si</option>
                  <option value="No">No</option>
                </select>
                {errors.beneficio_estado && (
                  <p className="text-danger">
                    {errors.beneficio_estado.message}
                  </p>
                )}
              </div>
              <div className="mb-3">
                <select className="form-input" {...register("tipo_propiedad")}>
                  <option value="">Tipo de propiedad</option>
                  <option value="Propia titulada">Propia titulada</option>
                  <option value="Propia no titulada">Propia no titulada</option>
                  <option value="Alquilada">Alquilada</option>
                  <option value="Prestada">Prestada</option>
                  <option value="Asentamiento informal o invasor">
                    Asentamiento informal o invasor
                  </option>
                </select>
                {errors.tipo_propiedad && (
                  <p className="text-danger">{errors.tipo_propiedad.message}</p>
                )}
              </div>
              <div className="mb-3">
                <select className="form-input" {...register("tipo_vivienda")}>
                  <option value="">Tipo de viviendad</option>
                  <option value="Casa de bloque">Casa de bloque</option>
                  <option value="Apartamento">Apartamento</option>
                  <option value="Barraca">Barraca</option>
                  <option value="Rancho o choza">Rancho o choza</option>
                </select>
                {errors.tipo_vivienda && (
                  <p className="text-danger">{errors.tipo_vivienda.message}</p>
                )}
              </div>
              <div className="mb-3">
                <select
                  className="form-input"
                  {...register("ingreso_familiar")}
                >
                  <option value="">Ingreso familiar</option>
                  <option value="Menos DE B/.300.00">Menos DE B/.300.00</option>
                  <option value="Entre B/.301.00 - B/.600.00">
                    Entre B/.301.00 - B/.600.00
                  </option>
                  <option value="Entre B/.601.00 - B/.1000.00">
                    Entre B/.601.00 - B/.1000.00
                  </option>
                  <option value="Entre B/.1,001.00 - B/.2,000.00">
                    Entre B/.1,001.00 - B/.2,000.00
                  </option>
                  <option value="Mas de B/.2,001.00">Mas de B/.2,001.00</option>
                </select>
                {errors.ingreso_familiar && (
                  <p className="text-danger">
                    {errors.ingreso_familiar.message}
                  </p>
                )}
              </div>
              <div className="mb-3">
                <input
                  {...register("personas_generan_ingresos")}
                  type="number"
                  className="form-input"
                  name="personas_generan_ingresos"
                  placeholder="Personas que generan ingresos"
                />
                {errors.personas_generan_ingresos && (
                  <p className="text-danger">
                    {errors.personas_generan_ingresos.message}
                  </p>
                )}
              </div>
              <div className="mb-3">
                <select
                  className="form-select"
                  {...register("necesidadhogar_id")}
                >
                  <option value="">Necesitades del hogar</option>
                  {necesidadResponse.map((item: any) => (
                    <option key={item.id} value={String(item.id)}>
                      {item.nombre}
                    </option>
                  ))}
                </select>
                {errors.necesidadhogar_id && (
                  <p className="text-danger">
                    {errors.necesidadhogar_id.message}
                  </p>
                )}
              </div>

              <div className="mb-3">
                <select
                  className="form-select"
                  {...register("prioridadcomunidad_id")}
                >
                  <option value="">Prioridades de la comunidad</option>
                  {prioridadResponse.map((item: any) => (
                    <option key={item.id} value={String(item.id)}>
                      {item.nombre}
                    </option>
                  ))}
                </select>
                {errors.prioridadcomunidad_id && (
                  <p className="text-danger">
                    {errors.prioridadcomunidad_id.message}
                  </p>
                )}
              </div>

              {btnEncuentasVisible && (
                <button
                  disabled={isSubmitting}
                  className="btn btn-sm bg-primary text-white"
                  type="submit"
                >
                  {isSubmitting ? "Loading..." : "Grabar"}
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Addencuesta;
