import {Eye, Lock, User, Square, SquareCheck, ArrowRight, EyeClosed} from "lucide-react";
import {type FormEvent, useState} from "react";
import {useAuth} from "../context/AuthContext.tsx"
import { Link, useNavigate } from "react-router-dom";
import logo from '../assets/logo.svg';


export default function Login() {
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [error, setError] = useState<string>('');
    const [check, setCheck] = useState<boolean>(false);

    const { login } = useAuth();
    const navigate = useNavigate();


    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        if (email.trim() === '' && password.trim() === '') {
            setError('Faltan ingresar credenciales');
            return;
        }


        if (email.trim() === '') {
            setError('Falta ingresar el email');
            return;
        }

        if (password.trim() === '') {
            setError('Falta ingresar la contraseña');
            return;
        }



        const result = login(email, password);

        if(!result.success){
            setError(result.error || 'Credenciales incorrectas');
            return;
        } else {
            setError('');
            navigate('/', { replace: true });
        }

        setEmail('');
        setPassword('');
        setError('');


    }


    return (
        <section className="auth-card-container">
            <div className="auth-card-header">
                <img src={logo} alt="logo" className="auth-card-logo" />
                {/*<span className="auth-status">*/}
                {/*    <span className="auth-status-dot" aria-hidden="true" />*/}
                {/*    Acceso Seguro*/}
                {/*</span>*/}
            </div>
            <div className="auth-card-presentation">
                <h1 className="auth-card-title">Bienvenido a tu homebanking</h1>
                <h3 className="auth-card-subtitle">Ingresa tus credenciales para operar</h3>
            </div>
            <div className="auth-card-form">
                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="auth-field">
                        <label>Email</label>
                        <div className="auth-input-wrapper">
                            <User/>
                            <input
                                type="email"
                                value={email}
                                onChange={(e)=> {
                                    setEmail(e.target.value);
                                    if (error) {setError('')}
                                }}
                                placeholder="email"
                            />
                        </div>
                    </div>

                    <div className="auth-field">
                        <label>Password</label>
                        <div className="auth-input-wrapper">
                            <Lock/>
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    if (error) {setError('')}
                                }}
                                placeholder="***********"
                            />
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="auth-toggle-password">
                                {showPassword ? <Eye size={20}/> : <EyeClosed size={20}/>}
                            </button>
                        </div>
                    </div>
                    {error && (
                        <div className="form-error">
                            <span>{error}</span>
                        </div>
                    )}

                    <div className="auth-card-actions">
                        <div className="auth-check-action">
                            <button type="button" className="check-btn" onClick={() => setCheck(!check)}>
                                {check ? <SquareCheck size={12}/> : <Square size={12}/>}
                            </button>
                            <p>Recordar mi usuario</p>
                        </div>
                        <p className="forgot-password">¿Olvidaste tu contraseña?</p>
                    </div>
                    <button type="submit" className="auth-submit-btn">
                        <span>Ingresar</span>
                        <ArrowRight size={15}/>
                    </button>

                </form>
                <div className="auth-card-footer">
                    <p className="auth-switch">
                        ¿No tenés cuenta?
                        <Link to="/register">Registrate</Link>
                    </p>
                </div>
            </div>

        </section>
    )

}

