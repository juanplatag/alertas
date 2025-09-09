import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { MdDownload } from "react-icons/md";
import { TableModel } from "../../components/data-table";
import { getColumns } from "./components/columns";
import { getColumnsHide } from "./components/columnsnovisible";
import Modal from "../../components/modal/Modal";
import ModalPdf from "../../components/modalPdf/ModalPdf";
//import { FormAdd } from "./components/FormAdd";
import { FormEdit } from "./components/FormEdit";
import { FormActas } from "./components/FormActas";
import { useSolicitud } from "../../hooks/useSolicitud";
//import * as solicitudService from "../../services/solicitud.services";
import { CRMContext } from "../../context/CRMContext";
import { downloadFile } from "../../lib/downloadFile";
//import { string } from "zod";

const Solicitud = () => {
  const navigate = useNavigate();
  const [auth, guardarAuth] = useContext<any>(CRMContext);

  if (!auth.auth) {
    navigate("/login");
  }

  //const [response, SetResponse] = useState("");
  const [padron, SetPadron] = useState("");
  const [solicitantes, SetSolicitantes] = useState("");
  //alert(typeof auth.junta_id)
 // const junta_id = String(auth.junta_id)

  const { response, error, message, isLoading,refreshData,setRefreshData} = useSolicitud(auth.junta_id);
  const [modalVisible, setModal] = useState(false);
  const [modalVisiblePdf, setModalPdf] = useState(false);
  const [actions, setActions] = useState(true);
  const [TituloModal, setTituloModal] = useState("Aprobación de solicitud");
  const [dataEdit, setDataEdit] = useState("");
  const [archivourl, setarchivourl] = useState("");
  const [url, setUrl] = useState("");

  const TituloPrograma = "Solicitudes";
//  const TituloModal = actions ? "Aprobación de solicitud" : "Informe Social y Acta de entrega";
 const UrlGlobal = "https://admin.monicomu.com";
 // const UrlGlobal = "http://localhost:8000"

  const addModal = () => {
    navigate("/addsolicitud");
  };

  const AddModalActas = (datos: any) => {
    setTituloModal("Informe Social y Acta de entrega")
    setDataEdit(datos);
    setModal(true);
    setActions(true);
  };

  const EditModal = (datos: any) => {
    setTituloModal("Aprobación de solicitud")
    setDataEdit(datos);
    setModal(true);
    setActions(false);
  };

  const EditModalCedula = (datos: any) => {
      if (datos.imagen_cedula) {
        const pdfUrl = UrlGlobal + "/api/pdfs/" + datos.imagen_cedula;
       // console.log(pdfUrl)
        setUrl(pdfUrl);
        setarchivourl(datos.imagen_cedula);
        setModalPdf(true);
      } else {
        Swal.fire({
          icon: "warning",
          title: "",
          text: "El archivo no existe para esta solicitud",
          confirmButtonColor: "#3085d6",
        });
      }
    };

    const EditModalNota = (datos: any) => {
      if (datos.imagen_nota) {
        const pdfUrl = UrlGlobal + "/api/pdfs/" + datos.imagen_nota;
       // console.log(pdfUrl)
        setUrl(pdfUrl);
        setarchivourl(datos.imagen_nota);
        setModalPdf(true);
      } else {
        Swal.fire({
          icon: "warning",
          title: "",
          text: "El archivo no existe para esta solicitud",
          confirmButtonColor: "#3085d6",
        });
      }
    };

    const EditModalInforme = (datos: any) => {
      if (datos.informe_social) {
        const pdfUrl = UrlGlobal + "/api/pdfs/" + datos.informe_social;
        
        setUrl(pdfUrl);
        setarchivourl(datos.informe_social);
        setModalPdf(true);
      } else {
        Swal.fire({
          icon: "warning",
          title: "",
          text: "El archivo no existe para esta solicitud",
          confirmButtonColor: "#3085d6",
        });
      }
    };

    const EditModalActa = (datos: any) => {
      if (datos.acta_entrega) {
        const pdfUrl = UrlGlobal + "/api/pdfs/" + datos.acta_entrega;
        
        setUrl(pdfUrl);
        setarchivourl(datos.acta_entrega);
        setModalPdf(true);
      } else {
        Swal.fire({
          icon: "warning",
          title: "",
          text: "El archivo no existe para esta solicitud",
          confirmButtonColor: "#3085d6",
        });
      }
    };


  const hideModal = () => {
    setModal(false);
  };

  const hideModalPdf = () => {
    setModalPdf(false);
  };

  const refrescar = () => {
    setRefreshData(!refreshData);
  };
  /*
    const columns = useMemo(
        () => getColumns(response,refrescar,EditModal ),
        [ response ]
    );*/

  const columns = (auth.rol === "Admin" || auth.rol === "Super") ? getColumns(response, refrescar, EditModal,AddModalActas,EditModalCedula,EditModalNota,EditModalInforme,EditModalActa) : getColumnsHide(response, refrescar, EditModal,AddModalActas,EditModalCedula,EditModalNota,EditModalInforme,EditModalActa)

  const modalAction = actions ? (
    //<FormAdd onCancel={hideModal} refrescar={refrescar} />
    <FormActas onCancel={hideModal} refrescar={refrescar} dataEdit={dataEdit} />
  ) : (
    <FormEdit onCancel={hideModal} refrescar={refrescar} dataEdit={dataEdit} />
  );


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

          <Modal
            isOpen={modalVisible}
            onClose={hideModal}
            size={"5xl"}
            title={TituloModal}
          >
            {modalAction}
          </Modal>

          <ModalPdf
            isOpen={modalVisiblePdf}
            onClose={hideModalPdf}
            size={"5xl"}
            title={"Archivo"}
            url={url}
            footer={
              <div className="flex justify-end space-x-2">
                <button
                  className="btn btn-sm bg-secondary text-white"
                  onClick={() => setModalPdf(false)}
                >
                  Cerrar
                </button>
                <button
                  onClick={() => downloadFile(url, archivourl)}
                  className="btn btn-sm bg-primary text-white"
                >
                    <MdDownload /><span>Descargar</span>
                </button>
              </div>
            }
          />
        </div>
      </div>
    </>
  );
};

export default Solicitud
