import { useAuth } from "./AuthProvider";
import { Navigate } from 'react-router-dom';

export function ProtectedRoute({children}){
    const {isAuthenticated} = useAuth();

   return isAuthenticated ? children : <Navigate to ="/login" replace/>
}