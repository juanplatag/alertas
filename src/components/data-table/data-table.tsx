import { useState } from 'react';

  import {
    useReactTable,
    SortingState,
    ColumnDef,
    getCoreRowModel,
    flexRender,
    getPaginationRowModel,
    getSortedRowModel,
    getFilteredRowModel,
  } from "@tanstack/react-table";

  import { downloadToExcel } from "../../lib/xlsx";
  import { DataTablePagination } from "./data-table-pagination";

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    TituloPrograma:string;
    addModal: () => void;
  }



export function TableModel<TData, TValue>({
    columns,
    data,
    TituloPrograma,
    addModal,
  }: DataTableProps<TData, TValue>) {

//export const TableModel = () => {
    //const finalData = useMemo(() => DATA, []);
    //const [data] = useState(() => [...mockData]);
    //const finalColumnDef = useMemo(() => columns, []);
  
    const [sorting, setSorting] = useState<SortingState>([]);
    const [filtering, setFiltering] = useState("");
  
    const table = useReactTable({
      data,
      columns,
      getCoreRowModel: getCoreRowModel(),
      getPaginationRowModel: getPaginationRowModel(),
      getSortedRowModel: getSortedRowModel(),
      getFilteredRowModel: getFilteredRowModel(),
      state: {
        sorting,
        globalFilter: filtering,
      },
      onGlobalFilterChange: setFiltering,
      onSortingChange: setSorting,
    });

    
  
    //   console.log("test", tableInstance.getHeaderGroups());
  
    return (
      <>
        <div className="xl:col-span-2">
          <div className="card">
            <div className="card-header flex justify-between items-center !border-0">
              <h4 className="card-title">{TituloPrograma}</h4>
              
              <div className="flex items-center gap-2">
                  <div className="relative flex rounded-md">
                    <input
                      type="text"
                      id="trailing-button-add-on-with-icon-and-button"
                      name="search"
                      value={filtering}
                      className="form-input bg-slate-100 border-0 ps-8 dark:bg-slate-700"
                      placeholder="Buscar..."
                      onChange={(e) => setFiltering(e.target.value)}
                    />
                    <div className="absolute inset-y-0 start-0 flex items-center pointer-events-none z-20 ps-3">
                      <i className="ri-search-line"></i>
                    </div>
                  </div>
                <button
                  onClick={() => downloadToExcel(data)}
                  type="button"
                  className="btn btn-sm bg-success text-white"
                >
                  <i className="ri-file-excel-2-line text-sm me-1.5"></i>
                  <span>Excel</span>
                </button>
                <button
                  onClick={addModal}
                  type="button"
                  className="btn btn-sm bg-primary text-white"
                >
                  + Nuevo
                </button>
              </div>
            </div>

            <div className="p-6 pt-0">
              {/*<div className="relative overflow-auto"> */}
              <div className="overflow-x-auto custom-scrollbar">
                <table className="border-collapse min-w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm shadow-sm">
                  <thead className="bg-slate-50 dark:bg-slate-700">
                    {table.getHeaderGroups().map((headerGroup) => (
                      <tr key={headerGroup.id}>
                        {headerGroup.headers.map((header) => (
                          <th
                            className="border border-slate-300 dark:border-slate-600 font-semibold px-3 py-3 text-slate-900 dark:text-slate-200 text-start"
                            key={header.id}
                          >
                            <div
                              {...{
                                className: header.column.getCanSort()
                                  ? "cursor-pointer select-none"
                                  : "",
                                onClick:
                                  header.column.getToggleSortingHandler(),
                              }}
                            >
                              {flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                              {{
                                asc: " 🔼",
                                desc: " 🔽",
                              }[header.column.getIsSorted() as string] ?? null}
                            </div>
                          </th>
                        ))}
                      </tr>
                    ))}
                  </thead>

                  <tbody>
                    {table.getRowModel().rows.map((row) => {
                      return (
                        <tr key={row.id}>
                          {row.getVisibleCells().map((cell) => {
                            return (
                              <td
                                className="border border-slate-300 dark:border-slate-700 px-2 py-2 text-slate-500 dark:text-slate-400"
                                key={cell.id}
                              >
                                {flexRender(
                                  cell.column.columnDef.cell,
                                  cell.getContext()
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
              <div className="row">
                <DataTablePagination table={table} />
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
  

  