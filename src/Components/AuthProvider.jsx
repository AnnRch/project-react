import React, {createContext, useState, useContext} from 'react';

const AuthContext = createContext(null);

export function AuthProvider({children}){

    const [isAuthenticated, setIsAuthenticated] = useState(
        !!localStorage.getItem('token')
    );

    const logIn = (token) => {
        localStorage.setItem('token', token);
        setIsAuthenticated(true);
    }
    const logOut = () => {
        localStorage.removeItem('token');
        setIsAuthenticated(false);
    }

    return(
        <AuthContext.Provider value={{isAuthenticated, logIn, logOut}}>
            {children}
        </AuthContext.Provider>
    )
}
export function useAuth(){
    return useContext(AuthContext);
}