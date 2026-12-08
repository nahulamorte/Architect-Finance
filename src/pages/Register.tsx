//import {Eye, Lock, User, Square, SquareCheck, ArrowRight, EyeClosed} from "lucide-react";
import {type FormEvent, useState} from "react";
import {useAuth} from "../context/AuthContext.tsx"
import {Link, useNavigate} from "react-router-dom";
import logo from '../assets/logo.svg';
import {ArrowRight, Eye, EyeClosed, Lock, Square, SquareCheck, User, Mail} from "lucide-react";

export default function Register() {
    const [email, setEmail] = useState<string>('');
    const [nombreCompleto, setNombreCompleto] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [error, setError] = useState<string>('');
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [check, setCheck] = useState<boolean>(false);

    const {register} = useAuth();
    const navigate = useNavigate();


    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        if (email.trim() === '' && nombreCompleto.trim() === '' && password.trim() === '') {
            setError('Faltan ingresar credenciales');
            return;
        }


        if (email.trim() === '') {
            setError('Email vacio, por favor ingresar el email');
            return
        }

        if (nombreCompleto === '') {
            setError('Falta ingresar el nombre');
            return;
        }

        if (password.trim() === '') {
            setError('Falta ingresar la contraseña');
            return;
        }

        if (!check) {
            setError('Debes aceptar los términos y condiciones');
            return;
        }

        const result = register(nombreCompleto, email, password);

        if (!result.success) {
            setError(result.error || 'Credenciales incorrectas');
            return;
        } else {
            setError('');
            navigate('/', {replace: true});
        }

        setEmail('');
        setNombreCompleto('');
        setPassword('');
        setError('');
    }

    return (
        <section className="auth-card-container">
            <div className="auth-card-header">
                <img src={logo} alt="logo" className="auth-card-logo"/>
            </div>

            <div className="auth-card-presentation">
                <h1 className="auth-card-title">Crea tu cuenta</h1>
                <h3 className="auth-card-subtitle">Ingresa tus credenciales para registrarte</h3>
            </div>
            <div className="auth-card-form">
                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="auth-field">
                        <label>Nombre completo</label>
                        <div className="auth-input-wrapper">
                            <User/>
                            <input
                                type="text"
                                value={nombreCompleto}
                                onChange={(e) => {
                                    setNombreCompleto(e.target.value);
                                    if (error) {
                                        setError('')
                                    }
                                }}
                                placeholder="nombre"
                            />
                        </div>
                    </div>

                    <div className="auth-field">
                        <label>Email</label>
                        <div className="auth-input-wrapper">
                            <Mail/>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (error) {
                                        setError('')
                                    }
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
                                    if (error) {
                                        setError('')
                                    }
                                }}
                                placeholder="***********"
                            />
                            <button type="button" onClick={() => setShowPassword(!showPassword)}
                                    className="auth-toggle-password">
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
                                {check ? <SquareCheck size={18}/> : <Square size={18}/>}
                            </button>
                            <p>Acepto términos y condiciones</p>
                        </div>
                    </div>
                    <button type="submit" className="auth-submit-btn">
                        <span>Registrarse</span>
                        <ArrowRight size={15}/>
                    </button>
                </form>
                <div className="auth-card-footer">
                    <p className="auth-switch">
                        ¿Ya tienes cuenta?
                        <Link to="/login">Iniciar sesión</Link>
                    </p>
                </div>
            </div>
        </section>
    )
}