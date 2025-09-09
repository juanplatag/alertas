import { createColumnHelper } from "@tanstack/react-table";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Swal from "sweetalert2";
import moment from "moment";
import { Tooltip } from "react-tooltip";
import { RiDeleteBin5Line } from "react-icons/ri";
import { FaRegFileAlt } from "react-icons/fa";
import { FaRegFileImage } from "react-icons/fa6";
import { LuFileCheck } from "react-icons/lu";
import { HiOutlineClipboardDocumentList } from "react-icons/hi2";
import { MdFilePresent } from "react-icons/md";
import { BsFileEarmarkPerson } from "react-icons/bs";
import useNotify from "../../../hooks/useNotify";
import * as solicitudService from "../../../services/solicitud.services";
import * as detallePedidoService from "../../../services/detallepedido.services";

const { notifyLoading, notifyLoadingUpdate, notifyError } = useNotify();
//enableHiding: (rol === 'Admin') ? true : false,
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

const addActas = async (id, datos, AddModalActas) => {
  const newData = datos.filter((item: any) => item.id == id);
  // console.log(newData)
  AddModalActas(newData[0]);
};

const editarCedula = async (id, datos, EditModalCedula) => {
  const newData = datos.filter((item: any) => item.id == id);
  //console.log(newData[0])
  EditModalCedula(newData[0]);
};

const editarNota = async (id, datos, EditModalNota) => {
  const newData = datos.filter((item: any) => item.id == id);
  //console.log(newData[0])
  EditModalNota(newData[0]);
};

const editarInforme = async (id, datos, EditModalInforme) => {
  const newData = await datos.filter((item: any) => item.id == id);
  EditModalInforme(newData[0]);
};

const editarActa = async (id, datos, EditModalActa) => {
  const newData = await datos.filter((item: any) => item.id == id);
  EditModalActa(newData[0]);
};

const handleDelete = async (id, datos, refrescar) => {
  let condicion = false;

  const resultado = datos.filter((obj: any) => {
    return obj.id == id;
  });
  // console.log(resultado);
  // console.log(resultado[0].junta_id);

  const criterio = {
    idpeticion: resultado[0].idpeticion,
    junta_id: resultado[0].junta_id,
  };

  await Swal.fire({
    title: "",
    text: `Desear Eliminar la Solicitud ?`,
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Aceptar",
    cancelButtonText: "Cancel",
  }).then((result) => {
    if (result.value) {
      condicion = true;
    }
  });

  if (condicion) {
    const toastId = notifyLoading("Eliminando...");
    try {
      const dataresultp = await solicitudService._delete(id);

      const { data } = await solicitudService.getDetallePeticion(criterio);
      data.data.forEach(async (obj: any) => {
        const dataresult = await detallePedidoService._delete(obj.id);
      });

      notifyLoadingUpdate(toastId, "Eliminado con exito", "success");
      refrescar();
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: error.response.data.message || "Información incorrecta",
      });
    }
  }
};

const itemClassName = "relative flex cursor-default select-none items-center rounded-sm px-4 py-2 text-sm outline-none transition-colors focus:bg-slate-50 data-[disabled]:pointer-events-none data-[disabled]:opacity-50";

const columnHelper = createColumnHelper();

export const getColumns = (
  data,
  refrescar,
  EditModal,
  AddModalActas,
  EditModalCedula,
  EditModalNota,
  EditModalInforme,
  EditModalActa
  
) => [
  columnHelper.accessor("idpeticion", {
    id: "idpeticion",
    header: "No. Solicitud",
  }),
  columnHelper.accessor("fecha_solicitud", {
    id: "fecha_solicitud",
    header: "Fecha solicitud",
  }),
  columnHelper.accessor("cedula", {
    id: "cedula",
    header: "cedula",
  }),
  columnHelper.accessor("nombrecompleto", {
    id: "nombrecompleto",
    header: "Nombre completo",
  }),
  columnHelper.accessor("name", {
    id: "name",
    header: "Comunidad",
  }),
  columnHelper.accessor("telefono", {
    id: "telefono",
    header: "Telefono",
  }),
  columnHelper.accessor("tiposolicitud", {
    id: "tiposolicitud",
    header: "Tipo solicitud",
  }),
  columnHelper.accessor("dias_transcurridos", {
    id: "dias_transcurridos",
    header: "Dias",
  }),
  columnHelper.accessor("estatus", {
    id: "estatus",
    header: "Estatus",
    cell: ctrlstatus,
  }),
  columnHelper.accessor("domicilio", {
    id: "domicilio",
    header: "Domicilio"
  }),


  columnHelper.accessor("action2", {
    header: "Archivos",
    cell: ({ row }) => (
      <>
         <DropdownMenu.Root>
      <DropdownMenu.Trigger className="inline-flex items-center justify-center whitespace-nowrap rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-300 disabled:pointer-events-none disabled:opacity-50 border border-slate-300 bg-white shadow-sm hover:bg-slate-50 text-slate-500 hover:text-slate-600 h-9 w-9">
        <svg
          className="fill-current"
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
        >
          <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM12.5 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM3.5 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
        </svg>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="z-50 min-w-[12rem] overflow-hidden rounded-lg border border-slate-200 bg-white py-1 text-slate-800 shadow-xl shadow-black/[.08] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2"
          align="end"
          sideOffset={12}
        >
 
          <DropdownMenu.Item onSelect={() => editarCedula(row.original.id, data, EditModalCedula)} className={itemClassName}>
          Imagen de la cédula
          </DropdownMenu.Item>
          <DropdownMenu.Item onSelect={() => editarNota(row.original.id, data, EditModalNota)} className={itemClassName}>
          Imagen de la nota
          </DropdownMenu.Item>
          <DropdownMenu.Item onSelect={() => editarInforme(row.original.id, data, EditModalInforme)} className={itemClassName}>
          Informe social
          </DropdownMenu.Item>
          <DropdownMenu.Item onSelect={() => editarActa(row.original.id, data, EditModalActa)} className={itemClassName}>
          Acta de entrega
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>

      </>
    ),
  }),



  columnHelper.accessor("action", {
    header: "Actions",
    cell: ({ row }) => (
      <>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="inline-flex items-center justify-center whitespace-nowrap rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-300 disabled:pointer-events-none disabled:opacity-50 border border-slate-300 bg-white shadow-sm hover:bg-slate-50 text-slate-500 hover:text-slate-600 h-9 w-9">
        <svg
          className="fill-current"
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
        >
          <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM12.5 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM3.5 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
        </svg>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="z-50 min-w-[12rem] overflow-hidden rounded-lg border border-slate-200 bg-white py-1 text-slate-800 shadow-xl shadow-black/[.08] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2"
          align="end"
          sideOffset={12}
        >
 
          <DropdownMenu.Item onSelect={() => editar(row.original.id, data, EditModal)} className={itemClassName}>
            Autorizar solicitud
          </DropdownMenu.Item>
          <DropdownMenu.Item onSelect={() => addActas(row.original.id, data, AddModalActas)} className={itemClassName}>
            Agregar Informe Social y Acta de entrega
          </DropdownMenu.Item>
          <DropdownMenu.Item onSelect={() => handleDelete(row.original.id, data, refrescar)} className={itemClassName}>
            Eliminar solicitud
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
      </>
    ),
  }),

];

function ctrlstatus(cell) {
  // console.log(cell);
  return cell.getValue() == "Aprobado" ? (
    <span className="inline-flex items-center px-1 rounded-full text-xs font-medium bg-success text-white">
      Aprobado
    </span>
  ) : cell.getValue() == "En Tramite" ? (
    <span className="inline-flex items-center px-1 rounded-full text-xs font-medium bg-warning text-white">
      En Tramite
    </span>
  ) : cell.getValue() == "No Aprobado" ? (
    <span className="inline-flex items-center px-1 rounded-full text-xs font-medium bg-danger text-white">
      No Aprobado
    </span>
  ) : (
    ""
  );
}

function ctrldias(cell) {
  // console.log(cell);
  const fecha1 = moment(new Date()).format("YYYY-MM-DD");
  const fecha2 = cell.getValue();
  const diasTrancurridos = fecha1.diff(fecha2, "dias");
  return diasTrancurridos;
}
