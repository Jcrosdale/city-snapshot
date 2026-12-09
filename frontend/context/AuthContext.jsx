import { createContext, useState } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
    // Stores logged in user's info
    const [user, setUser] = useState(null);
    // Stores JWT
    const [token, setToken] = useState(
        localStorage.getItem('token')
    );

    // Clear user's session
    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token')
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                token,
                setToken,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}