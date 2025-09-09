import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { CRMContext } from "../context/CRMContext";



const PublicRoute = () => {
  const [auth, guardarAuth] = useContext(CRMContext);

  //console.log("Publico")


  return auth.auth  ? <Navigate to="/" /> : <Outlet />
 /*if (!auth.auth) {
  return <Navigate to="/login" />
 }*/

};

export default PublicRoute;
