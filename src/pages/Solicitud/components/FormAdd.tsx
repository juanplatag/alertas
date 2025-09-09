import { useComunidades } from '../../../hooks/useComunidades'

export const FormAdd = ({onCancel,refrescar}:any) => {
 // const User = useAuthStore( state => state.user );
  const { response, error, message, isLoading,refreshData,setRefreshData} = useComunidades(User.junta_id);
return (
  <>


      <form >
        <div className="grid grid-cols-1 md:grid-cols-2  gap-6">

            <div className="flex gap-2">
                <input
                  type="text"
                  className="form-input"
                  id="username"
                  placeholder="Número de identificación" 
                />
                <div className="w-auto">
                <button className="btn bg-primary text-white" type="button">Consultar</button>
                </div>
            </div>


            <div>
              <input
                type="text"
                className="form-input"
                id="username"
                placeholder="Nombre completo" 
              />
            </div>


            <div>
              <select className="form-select">
                      <option value="">Género</option>
                      <option value="Femenino">Femenino</option>
                      <option value="Masculino">Masculino</option>
              </select>
            </div>

            <div>
                  <select className="form-select">
                      <option value="">Domicilio</option>
                      <option value="Residente">Residente</option>
                      <option value=">No Residente">No Residente</option>
                 </select>
            </div>




              <div>
                  <select className="form-select">
                          <option value="">Nacionalidad</option>
                          <option value="Nacional">Nacional</option>
                          <option value="Extranjero">Extranjero</option>
                  </select>
              </div>

              <div>
                <input
                  placeholder="Fecha de nacimiento"
                  type="date"
                  className="form-input"
                  id="useremail"
                />
              </div>

            <div>
              <input
                type="text"
                className="form-input"
                placeholder="Telefono de contacto"
                id="subject"
              />
            </div>



            <div>
                <select 
                 className="form-select"
                >
                <option value="">-- Comunidad --</option>
                {response.map((item) => (
                  <option key={item.id} value={String(item.id)}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>


            <div className="lg:col-span-2">
              <textarea
                placeholder="Dirección detallada"
                className="form-input"
                rows={3}
                id="message"
                defaultValue={""}
              />
            </div>
  
       </div>
      </form>
     
  </>
);
}
