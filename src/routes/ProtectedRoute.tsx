import {useAuth} from "../context/AuthContext.tsx";
import {Outlet, Navigate} from "react-router-dom";

export default function ProtectedRoute(){
    const  { isAuthenticated }  = useAuth();
    if (isAuthenticated){
        return (
            <>
                <Outlet />
            </>
        )
    }  else {
        return (<Navigate to="/login" replace />);
    }
}