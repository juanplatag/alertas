/*
interface ClientesProps<T> {
  clientes: T[]
}*/

export const Detallesol = ({ detalle }: any) => {
  return (
    <>

      <table className="border-collapse min-w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm shadow-sm">
 
        <tbody>
         {detalle.map((item, index) => (   
          <tr className="p-4" key={item.id}>

            <td className="border border-slate-300 dark:border-slate-700 px-4 py-4 text-slate-500 dark:text-slate-400">
            {item.idpeticion}
            </td>
    
            <td className="border border-slate-300 dark:border-slate-700 px-4 py-4 text-slate-500 dark:text-slate-400">
            {item.name}
            </td>

          </tr>
           ))}	
        </tbody>
      </table>
    </>
  );
};
