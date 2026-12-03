import {useAuth} from "../context/AuthContext.tsx";
import {Navigate, Outlet} from "react-router-dom";

export default function PublicRoute(){
    const  { isAuthenticated }  = useAuth();
    if (isAuthenticated){
        return (<Navigate to="/" replace />);
    } else {
        return (<Outlet />);
    }
}