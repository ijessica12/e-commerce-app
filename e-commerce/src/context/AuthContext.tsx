import { createContext, useContext, useEffect, useState } from 'react'


type User = {
    id: number,
    email: string,
    password: string
}

type AuthContextType = {
    user: User | null,
    login: (user: User) => void,
    logout: () => void
}
const AuthContext = createContext<AuthContextType | null>(null);
function AuthProvider({ children }: { children: React.ReactNode }) {

    const [user, setUser] = useState<User | null>(() => {
        const storedUser = localStorage.getItem('user');
        return storedUser ? JSON.parse(storedUser) : null;
    });
    const login = (user: User) => {
        setUser(user);
        localStorage.setItem('user', JSON.stringify(user));
    }
    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    }
    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }
    return context;
}

export { AuthProvider };