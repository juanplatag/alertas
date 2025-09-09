import { createColumnHelper } from "@tanstack/react-table";
import moment from "moment";
import IndeterminateCheckbox from "./IndeterminateCheckbox";

const columnHelper = createColumnHelper();

export const columnDef = [
  columnHelper.accessor("id", {
    header: "Id",
  }),
  {
    accessorFn: "name",
    header: "Nombre de la solicitud",
  },
  {
    accessorKey: "fecha_solicitud",
    header: "Fecha de la solicitud",
    cell: ({ getValue }) => moment(new Date(getValue())).format("DD-MM-YYYY"),
  },
  {
    accessorKey: "estatus",
    header: "Estatus",
    cell: "estatus",
  },
];



export const columnDefWithCheckBox = [
  {
    id: "select",
    header: ({ table }) => (
      <IndeterminateCheckbox
        {...{
          checked: table.getIsAllRowsSelected(),
          indeterminate: table.getIsSomeRowsSelected(),
          onChange: table.getToggleAllRowsSelectedHandler(),
        }}
      />
    ),
    cell: ({ row }) => (
      <IndeterminateCheckbox
        {...{
          checked: row.getIsSelected(),
          disabled: !row.getCanSelect(),
          indeterminate: row.getIsSomeSelected(),
          onChange: row.getToggleSelectedHandler(),
        }}
      />
    ),
  },
  columnHelper.accessor("id", {
    header: "Id",
  }),
  {
    accessorFn: (row) => `${row.name}`,
    header: "Nombre de la solicitud",
    
  },
  {
    accessorKey: "fecha_solicitud",
    header: "Fecha de la solicitud",
    cell: ({ getValue }) => moment(new Date(getValue())).format("DD-MM-YYYY"),
  },
  {
    accessorKey: "estatus",
    header: "Estatus"
  },
];

function myFn3(cell){
  // console.log(cell);
  return (<span style={{color: 'red'}}>{cell.getValue() + ` ${Math.random()}`}</span>)
}


function myFn4(cell){
  // console.log(cell);
  return ( <span style={{ fontWeight: 'bold' }}>{cell.getValue()}</span>)
}

function myFn5(cell){
  // console.log(cell);
  return ( <div style={{textAlign:"center"}}>{cell.getValue()}</div>)
}
