import { createColumnHelper } from '@tanstack/react-table';
import Swal from 'sweetalert2'
import useNotify from "../../../hooks/useNotify"
import * as JuntasService from '../../../services/juntas.services';


const { notifyLoading, notifyLoadingUpdate, notifyError } = useNotify()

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
  EditModal(newData[0])
}

const handleDelete = async (id, datos, refrescar) => {
  let condicion = false

  await Swal.fire({
    title: '',
    text: `Desear Eliminar la junta comunal ?`,
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Aceptar',
    cancelButtonText: 'Cancel'
  }).then((result) => {
    if (result.value) {
      condicion = true
    }
  });

  if (condicion) {
    const toastId = notifyLoading('Eliminando...')
    try {
      const { data }: any = await JuntasService._delete(id);
      notifyLoadingUpdate(toastId, 'Eliminado con exito', 'success')
      refrescar()

    } catch (error: any) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: error.response.data.message || 'Información incorrecta'
      })
    }
  }
};

const columnHelper = createColumnHelper();

export const getColumns = (data, refrescar, EditModal) =>

  [
    columnHelper.accessor('tipologia', {
      id: 'tipologia',
      header: 'Tipologia',
    }),
    columnHelper.accessor('metrica', {
      id: 'metrica',
      header: 'Metrica',
    }),

    columnHelper.accessor('umbral', {
      id: 'umbral',
      header: 'Umbral',
    }),

    columnHelper.accessor('cod_cliente', {
      id: 'cod_cliente',
      header: 'Cliente',
    }),

    columnHelper.accessor('no_poliza', {
      id: 'no_poliza',
      header: 'No Poliza',
    }),

    columnHelper.accessor('estatus', {
      id: 'estatus',
      header: 'Estatus',
      cell: ctrlstatus,
    }),

    columnHelper.accessor('FechaAlerta', {
      id: 'FechaAlerta',
      header: 'Fecha Alerta',
    }),



    columnHelper.accessor('action', {
      header: 'Actions',
      cell: ({ row }) => (
        <>
          <a
            className='text-xl text-primary'
            onClick={() => editar(row.original.id, data, EditModal)}
          >
            <i className="ri-edit-box-line text-lg align-middle me-1"></i>
          </a>
        </>
      ),
    }),

  ];

function ctrlstatus(cell) {
  // console.log(cell);
  return cell.getValue() == "Por Revisión" ? (
    <span className="inline-flex items-center px-1 rounded-full text-xs font-medium bg-danger text-white">
      Por Revisión
    </span>
  ) : cell.getValue() == "En Revisión" ? (
    <span className="inline-flex items-center px-1 rounded-full text-xs font-medium bg-warning text-white">
      En Revisión
    </span>
  ) : cell.getValue() == "Escalada" ? (
    <span className="inline-flex items-center px-1 rounded-full text-xs font-medium bg-info text-white">
      Escalada
    </span>
  ) :cell.getValue() == "Devuelta para Revisión" ? (
    <span className="inline-flex items-center px-1 rounded-full text-xs font-medium bg-primary text-white">
      Devuelta para Revisión
    </span>
  ) :cell.getValue() == "Cerrada" ? (
    <span className="inline-flex items-center px-1 rounded-full text-xs font-medium bg-success text-white">
      Cerrada
    </span>
  ) : (
    ""
  );
}