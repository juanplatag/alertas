import { useState,useContext } from "react";
import { TableModel }  from "../../components/data-table";
import { getColumns } from "./components/columns";
import  Modal  from '../../components/modal/Modal';
import {FormAdd} from './components/FormAdd'
import {FormEdit} from './components/FormEdit'
import { useRequestList } from '../../hooks/useRequestList'
//import { useAuthStore } from '../../stores';
import { useNavigate } from "react-router-dom";
import { CRMContext } from "../../context/CRMContext";

const TipoPeticion = () => {
   //const User = useAuthStore( state => state.user );
   const navigate = useNavigate();
   const [auth, guardarAuth] = useContext<any>(CRMContext);
   if (!auth.auth) {
     navigate("/login");
   }
   const { response, error, message, isLoading,refreshData,setRefreshData} = useRequestList(auth.junta_id);
   const [modalVisible, setModal] = useState(false)
   const [actions, setActions] = useState(true)
   const [dataEdit, setDataEdit] = useState("")

   const TituloPrograma = "Tipo de petición"
  
    const addModal = () => {
        setModal(true)
        setActions(true)
    }

    const EditModal = (datos:any) => {
        setDataEdit(datos)
        setModal(true)
        setActions(false)
    }
   
    const hideModal = () => {
       setModal(false)
    }

    const refrescar = () => {
        setRefreshData(!refreshData)
     }
/*
    const columns = useMemo(
        () => getColumns(response,refrescar,EditModal ),
        [ response ]
    );*/

    const columns = getColumns(response,refrescar,EditModal )

    const modalAction = actions ? (
        <FormAdd onCancel={hideModal} refrescar={refrescar}/>
            ) : <FormEdit onCancel={hideModal} refrescar={refrescar} dataEdit={dataEdit} />

return (    
    <>
       <div className="row">
            <div className="col-12">
                <TableModel 
                    columns={columns} 
                    data={response} 
                    TituloPrograma={TituloPrograma}
                    addModal={addModal}
                />
                <Modal isOpen={modalVisible} onClose={hideModal} size={"xl"} title={"Tipo de petición"}>
                     {modalAction}
                </Modal>     
            </div>  
        </div>
    </>
    )
};    


export default TipoPeticion