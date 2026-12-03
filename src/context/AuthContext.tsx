import {useEffect, useState, createContext, useContext, } from "react";
import type {ReactNode} from "react";
import type { User } from "../types/User.ts";
import type { StoredUser } from "../types/StoredUser.ts";


export interface AuthContextType {
    user: User | null
    isAuthenticated: boolean
    login: (email: string, password: string) => { success: boolean; error?: string }
    register: (name: string, email:string, password: string) => { success: boolean; error?: string }
    logout: () => void
}


/*

  4. El AuthProvider (por ahora solo con el estado user):
      • export function AuthProvider({ children }: { children: ReactNode })
      • Adentro, declara el estado user con useState<User | null>(...)
       leyendo de localStorage.getItem('currentUser') dentro de un try/catch
      con JSON.parse (si no existe o falla, devuelve null).
      • Y un useEffect que observe [user]: si user existe, lo guarda en localStorage.setItem('currentUser', JSON.stringify(user)); si user es
      null, lo borra con localStorage.removeItem('currentUser').
  5. El custom hook useAuth() al final:
      • Igualito a useBanking(), pero leyendo useContext(AuthContext).
*/
const AuthContext = createContext<AuthContextType | undefined>(undefined)

const getStoredUsers = (): StoredUser[] => {
    const registereds = localStorage.getItem("registeredUsers")
    if (registereds) {
        try {
            const parsedRegisteresUsers = JSON.parse(registereds);
            return Array.isArray(parsedRegisteresUsers) ? parsedRegisteresUsers : [];
        } catch (error){
            return [];
        }
    }
    return [];
}

export function AuthProvider({ children }: { children: ReactNode }){
    const [user, setUser] = useState<User | null>(() => {
        const currentUser = localStorage.getItem('user');
        if (currentUser !== null){
            try {
                const parsed = JSON.parse(currentUser);
                return parsed as User | null;
            } catch (error) {
                return null;
            }
        }
        return null;
    });

    useEffect(() => {
        if (user){localStorage.setItem("user", JSON.stringify(user));}
        else {localStorage.removeItem("user")};

    }, [user])

    const isAuthenticated = user !== null;

    const login = (email: string, password: string) => {
        const registeredUsers = getStoredUsers();

        const foundUser = registeredUsers.find(u => u.email === email && u.password === password);

        if (!foundUser) {
            return {success: false,
                error: `User not found`};
        } else {
            setUser({ id: foundUser.id, name: foundUser.name, email: foundUser.email })
        }

        return {success: true};

    }

    const register = (name: string, email:string, password: string) => {
        const registereUsers = getStoredUsers();

        const foundUser = registereUsers.some(u => u.email.toLowerCase() === email.toLowerCase());
        if (foundUser) {
            return {success: false,
                error: 'El usuario con esas credenciales ya existe'}
        } else {
            const newUser: StoredUser = {
                id: "user-" + Date.now(),
                name: name,
                email: email,
                password: password
            };
            localStorage.setItem("registeredUsers", JSON.stringify([...registereUsers, newUser]));
            setUser({id: newUser.id, name: name, email: email.toLowerCase()});

            return {success: true}
        }
    }

    const logout = () => {setUser(null);}

    const contextValue: AuthContextType = {
        user,
        isAuthenticated,
        login,
        register,
        logout
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(){
    const context = useContext(AuthContext);
    if (!context){ throw new Error('UseAuth debe usarse dentro de un Auth provider') }
    return context;
}