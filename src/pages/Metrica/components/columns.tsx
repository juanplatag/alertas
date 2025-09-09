import { createColumnHelper } from '@tanstack/react-table';
import Swal from 'sweetalert2'
import useNotify from "../../../hooks/useNotify"
import * as metricaService from "../../../services/metrica.services";

const { notifyLoading, notifyLoadingUpdate, notifyError } = useNotify()

/*interface columnProps {
     delete: (id:number) => void;
}

interface ColumnsProps<T> {
    data: T[];
  }
*/

const editar = async (id, datos,EditModal) => {
    const newData = datos.filter((item:any) => item.id_metrica == id);
   // console.log(newData)
    EditModal(newData[0])
}

const handleDelete = async (id, datos,refrescar) => {
    let condicion = false

    await Swal.fire({
      title: '',
      text: `Desear Eliminar la metrica ?`,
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

    if(condicion){
       const toastId = notifyLoading('Eliminando...')
        try {
          const { data }:any = await metricaService._delete(id);
          notifyLoadingUpdate(toastId, 'Eliminado con exito', 'success')
          refrescar()
         
        } catch (error:any){
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: error.response.data.message || 'Información incorrecta'
          })
        }
    }
  };

const columnHelper = createColumnHelper();

export const getColumns = (data,refrescar,EditModal) =>

      [
    columnHelper.accessor('nombretipologia', {
        id: 'nombretipologia',
        header: 'Descripción de la tipología',
    }),
    columnHelper.accessor('nombre', {
      id: 'nombre',
      header: 'Descripción de la métrica  ',
  }),
    columnHelper.accessor('operador', {
      id: 'operador',
      header: 'Operador',
  }),
    columnHelper.accessor('valor', {
        id: 'valor',
        header: 'valor',
    }),

    columnHelper.accessor('umbral', {
      id: 'umbral',
      header: 'Umbral',
  }),

      columnHelper.accessor('estatus', {
      id: 'estatus',
      header: 'Estatus',
  }),
   
    columnHelper.accessor('action', {
        header: 'Actions',
        cell: ({ row }) => (
            <>
            <a  className='text-xl text-primary' onClick={() => editar(row.original.id_metrica,data,EditModal)}><i className="ri-edit-box-line text-lg align-middle me-1"></i></a>
            <a  className='text-xl text-danger' onClick={() => handleDelete(row.original.id_metrica, data,refrescar)}><i className="ri-delete-bin-line text-lg align-middle me-1"></i></a>
            
            </>
            
        ),
      }),
   
    ];

