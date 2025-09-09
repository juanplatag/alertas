
import { Table } from "@tanstack/react-table";


interface DataTablePaginationProps<TData> {
table: Table<TData>;
}

export function DataTablePagination<TData>({
table,
}: DataTablePaginationProps<TData>) {
return (
    <div className="flex justify-between items-center mt-6 gap-2">

        <div className="flex justify-between items-center">
           
                <span>
                Página{" "} {table.getState().pagination.pageIndex + 1} de{" "}
                {table.getPageCount()}{" "}
                </span>
                <span>
                &nbsp; &nbsp;  | &nbsp; &nbsp;  ir a la página:
                     
                </span> &nbsp; &nbsp;
                <span>
           
                    <select 
                        className="form-select"
                        value={table.options.state.pagination.pageSize}
                        onChange={(e) => table.setPageSize(e.target.value)}
                    >
                         {[10, 20, 30, 40, 50].map((pageSize) => (
                            <option key={pageSize} value={pageSize}>{pageSize}</option>
                         ))}
                       </select> 
               </span>
           
        </div>    
 

        <div className="flex">
           
           
                <span>
                <button 
                    type="button" 
                    className="btn btn-sm border-primary text-primary hover:bg-primary hover:text-white"
                     onClick={() => table.setPageIndex(0)}
                    disabled={!table.getCanPreviousPage()}
                >
                      <i className="ri-arrow-left-double-line"></i>
                </button>
                </span>
                <button 
                     type="button" 
                     className="btn btn-sm border-primary text-primary hover:bg-primary hover:text-white"
                     onClick={() => table.previousPage()}
                     disabled={!table.getCanPreviousPage()}
                >
                      <i className=" ri-arrow-left-s-line"></i>
                </button>
                <button 
                     type="button" 
                     className="btn btn-sm border-primary text-primary hover:bg-primary hover:text-white"
                     onClick={() => table.nextPage()}
                     disabled={!table.getCanNextPage()}
                >
                      <i className="ri-arrow-right-s-line"></i>
                 </button>
                <button 
                     type="button" 
                     className="btn btn-sm border-primary text-primary hover:bg-primary hover:text-white"
                     onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                     disabled={!table.getCanNextPage()}
                >
                      <i className="ri-arrow-right-double-line"></i>
                </button>
     
        </div>         
                  
    </div>  
);
}