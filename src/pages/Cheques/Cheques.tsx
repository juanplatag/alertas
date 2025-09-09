import { useState, useContext } from "react";
import Swal from "sweetalert2";
import { MdDownload } from "react-icons/md";
import { TableModel } from "../../components/data-table";
import { getColumns } from "./components/columns";
import Modal from "../../components/modal/Modal";
import ModalPdf from "../../components/modalPdf/ModalPdf";
import { FormAdd } from "./components/FormAdd";
import { FormEdit } from "./components/FormEdit";
import { useCheques } from "../../hooks/useCheques";
//import { useAuthStore } from '../../stores';
import { useNavigate } from "react-router-dom";
import { CRMContext } from "../../context/CRMContext";
import { downloadFile } from "../../lib/downloadFile";

const Cheques = () => {
  //const User = useAuthStore( state => state.user );
  const navigate = useNavigate();
  const [auth, guardarAuth] = useContext<any>(CRMContext);
  if (!auth.auth) {
    navigate("/login");
  }
  const { response, error, message, isLoading, refreshData, setRefreshData } =
    useCheques(auth.junta_id);
  const [modalVisible, setModal] = useState(false);
  const [modalVisiblePdf, setModalPdf] = useState(false);
  const [url, setUrl] = useState("");
  const [actions, setActions] = useState(true);
  const [dataEdit, setDataEdit] = useState("");
  const [archivourl, setarchivourl] = useState("");

  const TituloPrograma = "Cheques";
  const UrlGlobal = "https://admin.monicomu.com";
  //const UrlGlobal = "http://localhost:8000"

  const addModal = () => {
    setModal(true);
    setActions(true);
  };

  const EditModal = (datos: any) => {
    setDataEdit(datos);
    setModal(true);
    setActions(false);
  };

  const EditModalPdf = (datos: any) => {
    if (datos.imagen_pdf) {
      const pdfUrl = UrlGlobal + "/api/pdfs/" + datos.imagen_pdf;
      setUrl(pdfUrl);
      setarchivourl(datos.imagen_pdf);
      setModalPdf(true);
    } else {
      Swal.fire({
        icon: "warning",
        title: "",
        text: "No existe PDF para este cheque",
        confirmButtonColor: "#3085d6",
      });
    }
  };

  const EditModalImagen = (datos: any) => {
    if (datos.imagen_foto) {
      const pdfUrl = UrlGlobal + "/images/" + datos.imagen_foto;
      setUrl(pdfUrl);
      setarchivourl(datos.imagen_foto);
      setModalPdf(true);
    } else {
      Swal.fire({
        icon: "warning",
        title: "",
        text: "No existe imagen para este cheque",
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

  const columns = getColumns(
    response,
    refrescar,
    EditModal,
    EditModalPdf,
    EditModalImagen
  );

  const modalAction = actions ? (
    <FormAdd onCancel={hideModal} refrescar={refrescar} />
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
            size={"lg"}
            title={"Cheques"}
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

export default Cheques
