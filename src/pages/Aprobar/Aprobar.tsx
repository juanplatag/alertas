import { useState, useContext, useEffect, useMemo } from "react";
import {
  useReactTable,
  flexRender,
  getCoreRowModel,
} from "@tanstack/react-table";
import { columnDefWithCheckBox } from "./components/columnscheck";
import * as solicitudService from "../../services/solicitud.services";
//import { CRMContext } from "../../context/CRMContext";

export const Aprobar = () => {
  // const finalData = React.useMemo(() => dataJSON, []);
  const [response, SetResponse] = useState("");
  const finalColumnDef = useMemo(() => columnDefWithCheckBox, []);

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

  const fetchData = async () => {
    try {
      const { data } = await solicitudService.getDetallePeticion("1727551873836");
      await SetResponse(data.data);
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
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
      <hr />
      <div>
        <ul>
          {tableInstance.getSelectedRowModel().flatRows.map((el) => {
            return <li key={el.id}>{JSON.stringify(el.original)}</li>;
          })}
        </ul>
      </div>
    </>
  );
};
