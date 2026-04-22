import { createContext } from "react";

/* Creates the authentication context, which will store authentication state (true/false)
as well as the functions login and logout. */
const AuthContext = createContext();

export default AuthContext;