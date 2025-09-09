import { useState, useEffect, useMemo, useRef, useContext } from "react";
import { useReactToPrint } from "react-to-print";
import Swal from "sweetalert2";
import {
  useReactTable,
  flexRender,
  getCoreRowModel,
} from "@tanstack/react-table";
import { columnDefWithCheckBox } from "./columnscheck";
import * as solicitudService from "../../../services/solicitud.services";
import { CRMContext } from "../../../context/CRMContext";

import * as detallePedidoService from "../../../services/detallepedido.services";

//const urlImages = "http://localhost:8000/images/"
const urlImages = "https://admin.monicomu.com/images/";

export const FormEdit = ({ onCancel, refrescar, dataEdit }: any) => {
  const [auth, guardarAuth] = useContext<any>(CRMContext);
  const [response, SetResponse] = useState("");
  const finalColumnDef = useMemo(() => columnDefWithCheckBox, []);
  const [imagenheader, setImagenHeader] = useState("");

  const contentRef = useRef<HTMLDivElement>(null);
  const reactToPrintFn = useReactToPrint({ contentRef });

  const [rowSelection, setRowSelection] = useState({});

  const tableInstance = useReactTable({
    columns: finalColumnDef,
    data: response,
    getCoreRowModel: getCoreRowModel(),
    state: {
      rowSelection: rowSelection,
    },
    onRowSelectionChange: setRowSelection,
    enableRowSelection: true,
  });

  const estado =
    dataEdit.estatus == "Aprobado" ? (
      <span className="inline-flex items-center px-1 rounded-full text-xs font-medium bg-success text-white">
        Aprobado
      </span>
    ) : dataEdit.estatus == "En Tramite" ? (
      <span className="inline-flex items-center px-1 rounded-full text-xs font-medium bg-warning text-white">
        En Tramite
      </span>
    ) : dataEdit.estatus == "No Aprobado" ? (
      <span className="inline-flex items-center px-1 rounded-full text-xs font-medium bg-danger text-white">
        No Aprobado
      </span>
    ) : (
      ""
    );

  const noaprobar = () => {
    let condicion = false;

    Swal.fire({
      title: "",
      text: `Esta seguro(a) de no aprobar la solicitud ?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Aceptar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.value) {
        const { data } = await detallePedidoService.updateped(dataEdit.id, {
          estatus: "No Aprobado",
        });
        refrescar();
        onCancel();
       
      }
    });
  };

  const aprobar = async () => {
    let condicion = false;

    const apro = await tableInstance
      .getSelectedRowModel()
      .flatRows.map((el) => {
        return el.original;
      });

    if (apro.length > 0) {
      Swal.fire({
        title: "",
        text: `Desear aprobar la solicitud ?`,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Aceptar",
        cancelButtonText: "Cancelar",
      }).then(async (result) => {
        if (result.value) {
          condicion = true;
         
          await actualizar(apro);
          refrescar();
          onCancel();
         
         
        }
      });
    } else {
      Swal.fire({
        icon: "warning",
        title: "",
        text: "Debe seleccionar al menos una solicitud para la aprobación",
        confirmButtonColor: "#3085d6",
      });
    }
  };

  const actualizar = async (apro:any) => {
    try {
      // console.log("dataEdit :",dataEdit.id);

      const  {data}  = await detallePedidoService.updateped(dataEdit.id, {
            estatus: "Aprobado",
          });
       //   console.log("Data1 :",data);
       //   console.log("apro", apro);

          apro.forEach(async (obj) => {
            const { data } = await detallePedidoService.update(obj.id, {
              estatus: "Aprobado",
            });
        //    console.log("Data2 :",data);
          });
    } catch (error: any) {
     // await setImagenHeader("");
     console.log(error)
    }
  };

  const fetchData = async () => {
    try {
      const criterio = {
        idpeticion: dataEdit.idpeticion,
        junta_id: auth.junta_id,
      };
      const { data } = await solicitudService.getDetallePeticion(criterio);
      await SetResponse(data.data);
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  const consultarAPI = async () => {
    try {
      if (auth.imagen_pdf) {
        const url = urlImages + auth.imagen_pdf;
        await setImagenHeader(url);
      } else {
        await setImagenHeader("assets/images/desktop-dark.png");
      }
    } catch (error: any) {
      await setImagenHeader("");
    }
  };

  useEffect(() => {
    consultarAPI();
    fetchData();
  }, []);

  return (
    <>
      <div ref={contentRef}>
        <div className="card">
          <div className="p-6">
            <div className="flex justify-between items-center">
              <div>
                <img src={imagenheader} height="39" width="125" />
              </div>
              <div>
                <h4 className="text-lg">Solicitud</h4>
              </div>
            </div>

            <div className="mb-14">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="col-span-1">
                  <h6 className="font-semibold text-gray-500 dark:text-gray-200 mb-2">
                    Nombre Completo: {dataEdit.nombrecompleto}
                  </h6>
                  <h6 className="font-semibold text-gray-500 dark:text-gray-200 mb-2">
                    Cedula: {dataEdit.cedula}
                  </h6>
                  <h6 className="font-semibold text-gray-500 dark:text-gray-200 mb-2">
                    Comunidad: {dataEdit.name}
                  </h6>
                  <h6 className="font-semibold text-gray-500 dark:text-gray-200 mb-2">
                    Telefono: {dataEdit.telefono}
                  </h6>
                  <h6 className="text-xs">Dirección: {dataEdit.direccion}</h6>
                </div>
                <div className="col-span-1">
                  <div className="flex sm:justify-end space-y-2">
                    <div className="grid gap-3">
                      <div className="grid grid-cols-4 gap-x-3">
                        <h6 className="col-span-2 font-semibold text-gray-500 dark:text-gray-200">
                          Fecha Sol:
                        </h6>
                        <p className="col-span-2 sm:text-end text-gray-400">
                          {dataEdit.fecha_solicitud}
                        </p>
                      </div>
                      <div className="grid grid-cols-4 gap-x-3">
                        <h6 className="col-span-2 font-semibold text-gray-500 dark:text-gray-200">
                          Estatus:
                        </h6>
                        <p className="col-span-2 sm:text-end text-gray-400">
                          {estado}
                        </p>
                      </div>
                      <div className="grid grid-cols-4 gap-x-3">
                        <h6 className="col-span-2 font-semibold text-gray-500 dark:text-gray-200">
                          No Solicitud:
                        </h6>
                        <p className="col-span-2 sm:text-end text-gray-400">
                          {dataEdit.idpeticion}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <table className="border-collapse min-w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm shadow-sm">
              <thead className="bg-slate-50 dark:bg-slate-700">
                {tableInstance.getHeaderGroups().map((headerEl) => {
                  return (
                    <tr key={headerEl.id}>
                      {headerEl.headers.map((columnEl) => {
                        return (
                          <th
                            className="border border-slate-300 dark:border-slate-600 font-semibold px-3 py-3 text-slate-900 dark:text-slate-200 text-start"
                            key={columnEl.id}
                            colSpan={columnEl.colSpan}
                          >
                            {columnEl.isPlaceholder
                              ? null
                              : flexRender(
                                  columnEl.column.columnDef.header,
                                  columnEl.getContext()
                                )}
                          </th>
                        );
                      })}
                    </tr>
                  );
                })}
              </thead>
              <tbody>
                {tableInstance.getRowModel().rows.map((rowEl) => {
                  return (
                    <tr key={rowEl.id}>
                      {rowEl.getVisibleCells().map((cellEl) => {
                        return (
                          <td
                            className="border border-slate-300 dark:border-slate-700 px-2 py-2 text-slate-500 dark:text-slate-400"
                            key={cellEl.id}
                          >
                            {flexRender(
                              cellEl.column.columnDef.cell,
                              cellEl.getContext()
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="flex justify-end items-center gap-2 pt-3 border-t dark:border-slate-700">
        <button
          className="btn btn-sm bg-secondary text-white"
          onClick={onCancel}
        >
          Salir
        </button>

        <button
          className="btn btn-sm bg-danger text-white"
          onClick={() => reactToPrintFn()}
        >
          Imprimir
        </button>

        {dataEdit.estatus == "En Tramite" && (
          <>
            <button
              className="btn btn-sm bg-danger text-white"
              type="submit"
              onClick={noaprobar}
            >
              No Aprobar
            </button>
            <button
              className="btn btn-sm bg-primary text-white"
              type="submit"
              onClick={aprobar}
            >
              Aprobar
            </button>
          </>
        )}
      </div>
    </>
  );
};
