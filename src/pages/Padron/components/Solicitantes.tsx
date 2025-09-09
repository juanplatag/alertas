import { useContext, useEffect, useState } from "react";
import { CRMContext } from "../../../context/CRMContext";


export const Solicitantes = ({ clte }: any) => {
  //console.log(clte)
  const [auth, guardarAuth] = useContext<any>(CRMContext);

  return (
    <>
      <div className="mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h4 className="text-lg">Datos Personales</h4>
          </div>
        </div>
      </div>

      <table className="border-collapse min-w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm shadow-sm">
            <tbody>
              <tr className="p-4">
                <td className="border border-slate-300 dark:border-slate-700 px-4 py-4 text-slate-500 dark:text-slate-400">
                  Cedula:
                </td>

                <td className="border border-slate-300 dark:border-slate-700 px-4 py-4 text-slate-500 dark:text-slate-400">
                  {clte.cedula}
                </td>
              </tr>
              <tr className="p-4">
                <td className="border border-slate-300 dark:border-slate-700 px-4 py-4 text-slate-500 dark:text-slate-400">
                  Nombre:
                </td>

                <td className="border border-slate-300 dark:border-slate-700 px-4 py-4 text-slate-500 dark:text-slate-400">
                  {clte.nombre}
                </td>
              </tr>
              <tr className="p-4">
                <td className="border border-slate-300 dark:border-slate-700 px-4 py-4 text-slate-500 dark:text-slate-400">
                  Fecha de nacimiento:
                </td>

                <td className="border border-slate-300 dark:border-slate-700 px-4 py-4 text-slate-500 dark:text-slate-400">
                  {clte.fecha_nac}
                </td>
              </tr>
              <tr className="p-4">
                <td className="border border-slate-300 dark:border-slate-700 px-4 py-4 text-slate-500 dark:text-slate-400">
                  Sexo:
                </td>

                <td className="border border-slate-300 dark:border-slate-700 px-4 py-4 text-slate-500 dark:text-slate-400">
                  {clte.sexo = 'M' ? 'Masculino' : 'Femenino'}
                </td>
              </tr>
              <tr className="p-4">
                <td className="border border-slate-300 dark:border-slate-700 px-4 py-4 text-slate-500 dark:text-slate-400">
                  Provincia:
                </td>

                <td className="border border-slate-300 dark:border-slate-700 px-4 py-4 text-slate-500 dark:text-slate-400">
                  {clte.provincia}
                </td>
              </tr>
              <tr className="p-4">
                <td className="border border-slate-300 dark:border-slate-700 px-4 py-4 text-slate-500 dark:text-slate-400">
                  Distrito:
                </td>

                <td className="border border-slate-300 dark:border-slate-700 px-4 py-4 text-slate-500 dark:text-slate-400">
                  {clte.distrito}
                </td>
              </tr>
              <tr className="p-4">
                <td className="border border-slate-300 dark:border-slate-700 px-4 py-4 text-slate-500 dark:text-slate-400">
                  Corregimiento:
                </td>

                <td className="border border-slate-300 dark:border-slate-700 px-4 py-4 text-slate-500 dark:text-slate-400">
                  {clte.corregimiento}
                </td>
              </tr>
              <tr className="p-4">
                <td className="border border-slate-300 dark:border-slate-700 px-4 py-4 text-slate-500 dark:text-slate-400">
                  Centro de votación:
                </td>

                <td className="border border-slate-300 dark:border-slate-700 px-4 py-4 text-slate-500 dark:text-slate-400">
                  {clte.centro}
                </td>
              </tr>
            </tbody>
          </table>
    </>
  );
};
