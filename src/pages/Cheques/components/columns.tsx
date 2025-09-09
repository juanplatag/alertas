import { createColumnHelper } from "@tanstack/react-table";
import Swal from "sweetalert2";
import { FaFilePdf } from "react-icons/fa6";
import { FaRegFileImage } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import useNotify from "../../../hooks/useNotify";
import * as ChequesService from "../../../services/cheques.services";

const { notifyLoading, notifyLoadingUpdate, notifyError } = useNotify();

/*interface columnProps {
     delete: (id:number) => void;
}

interface ColumnsProps<T> {
    data: T[];
  }
*/

const editar = async (id, datos, EditModal) => {
  const newData = datos.filter((item: any) => item.id == id);
  // console.log(newData)
  EditModal(newData[0]);
};

const editarPdf = async (id, datos, EditModalPdf) => {
  const newData = datos.filter((item: any) => item.id == id);
 //console.log(newData[0])
 EditModalPdf(newData[0]);
};

const editarImagen = async (id, datos, EditModalImagen) => {
  const newData = datos.filter((item: any) => item.id == id);
 //console.log(newData[0])
 EditModalImagen(newData[0]);
};

const handleDelete = async (id, datos, refrescar) => {
  
  let condicion = false;

  await Swal.fire({
    title: "",
    text: `Desear Eliminar el cheque ?`,
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Aceptar",
    cancelButtonText: "Cancelar",
  }).then((result) => {
    if (result.value) {
      condicion = true;
    }
  });

  if (condicion) {
    const toastId = notifyLoading("Eliminando...");
    try {
      const { data }: any = await ChequesService._delete(id);
      notifyLoadingUpdate(toastId, "Eliminado con exito", "success");
      refrescar();
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: error.response.data.message || "Información incorrecta",
        confirmButtonColor: "#3085d6",
      });
    }
  }
};

const columnHelper = createColumnHelper();

export const getColumns = (data, refrescar, EditModal,EditModalPdf,EditModalImagen) => [
  columnHelper.accessor("cheque", {
    id: "cheque",
    header: "Cheque",
  }),
  columnHelper.accessor("monto", {
    id: "monto",
    header: "Monto",
  }),
  columnHelper.accessor("fechacheque", {
    id: "fechacheque",
    header: "Fecha cheque",
  }),
  columnHelper.accessor("cedula", {
    id: "cedula",
    header: "Cédula",
  }),
  columnHelper.accessor("beneficiario", {
    id: "beneficiario",
    header: "Beneficiario",
  }),
  columnHelper.accessor("destinatario", {
    id: "destinatario",
    header: "Destinatario",
  }),
  columnHelper.accessor("partida", {
    id: "partida",
    header: "Partida",
  }),
  columnHelper.accessor("ctabancaria", {
    id: "ctabancaria",
    header: "Cta bancaria",
  }),
  columnHelper.accessor("imagen_pdf", {
    header: "Pdf",
    cell: ({ row }) => (
      <>

        <a
          className="text-xl text-danger"
          onClick={() => editarPdf(row.original.id, data, EditModalPdf)}
        >
          {/*<i className="ri-edit-box-line text-lg align-middle me-1"></i> */}
          <FaFilePdf />
        </a>
   
      </>
    ),
  }),
  columnHelper.accessor("imagen_foto", {
    header: "Imagen",
    cell: ({ row }) => (
      <>

        <a
          className="text-xl text-info"
          onClick={() => editarImagen(row.original.id, data, EditModalImagen)}
        >
          {/*<i className="ri-edit-box-line text-lg align-middle me-1"></i> */}
          <FaRegFileImage />
        </a>
   
      </>
    ),
  }),
  columnHelper.accessor("action", {
    header: "Actions",
    cell: ({ row }) => (
      <>
        <a
          className="text-xl text-primary"
          onClick={() => editar(row.original.id, data, EditModal)}
        >
          <i className="ri-edit-box-line text-lg align-middle me-1"></i>
        </a>
        <a
          className="text-xl text-danger"
          onClick={() => handleDelete(row.original.id, data, refrescar)}
        >
          <i className="ri-delete-bin-line text-lg align-middle me-1"></i>
        </a>
      </>
    ),
  }),
];
