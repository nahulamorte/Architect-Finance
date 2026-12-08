import './AuthLayout.css'
import { Outlet } from 'react-router-dom';
import { Lock } from 'lucide-react'


export default function AuthLayout(){
    return(
        <div className="auth-page">
            <div className="auth-card">
                <Outlet />
            </div>
            <footer className="auth-page-footer">
                <Lock size={15} />
                <p>Conexion cifrada de extremo a extremo</p>
                <p>Architect Finance</p>
            </footer>
        </div>
    )
}

