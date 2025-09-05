import { useAuth } from "./AuthProvider";
import { Navigate } from 'react-router-dom';
import { Link } from "react-router-dom";

export function ProtectedRoute({children}){
    const {isAuthenticated} = useAuth();

    console.log("isAuthenticated : "+isAuthenticated);
    console.log(!!localStorage.getItem("token"));
   return isAuthenticated ? children : <Navigate to ="/login" replace/>
//    need to check if CreateAccount button was pressed
    // return isAuthenticated ? children : <Link to="/"></Link>
}