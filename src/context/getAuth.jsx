import { useContext } from "react";
import AuthContext from "./AuthContextInitial";

/* Provides all values in AuthContext more efficiently */
export const getAuth = () => useContext(AuthContext);