import { createContext, useContext, useState } from 'react';
import { getAuth } from './getAuth';
import AuthContext from './AuthContextInitial';




/* This authenticator affects all children that it wraps, making it accessible 
and usable in whatever childrne components it wraps, that being <App/> in this case
and everything underneath <App/> */
export const Authentication = ({children}) => {
    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        return localStorage.getItem("auth") === "true";
    });

    /* Sets the authentication state to true if the correct authentication
    values are entered. Values are hardcoded as a placeholder. */
    const login = (username, password) => {
        
        if (username === 'Gwen' && password === '54321'){
            setIsAuthenticated(true);
            localStorage.setItem("auth", "true")
            console.log("Login function ran!");
            return true;

        }
        else return false;
    }

    /* Logs the user out, setting the authentication state to false. */
    const logout = () => {
        setIsAuthenticated(false);
        localStorage.removeItem("auth");
    }
    console.log(isAuthenticated);

    /* Provides isAuthenticated, login, and logout to any component wrapped by  */
    return (
        <AuthContext.Provider value = {{isAuthenticated, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

