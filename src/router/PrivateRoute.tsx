
import {useContext} from 'react';
import {Navigate, Outlet} from 'react-router-dom';
import { CRMContext } from "../context/CRMContext";


const PrivateRoute = () => {

  const [auth, guardarAuth] = useContext(CRMContext);

  //console.log("Privado")
  //console.log(auth.auth)
 // console.log(auth.token)
  //console.log(auth)

  return auth.auth ? <Outlet /> : <Navigate to="/login" />;
  
  //return children;
 /* if (auth.auth) {
    return <Outlet />
  }*/

 

};

export default PrivateRoute;
