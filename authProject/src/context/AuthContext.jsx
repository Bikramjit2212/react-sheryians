import { createContext, useState } from "react";

export const Auth = createContext()

export const AuthProvider = ({children}) => {
    const [registeredUsers, setRegisteredUsers] = useState([])
    const [loggedIn, setLoggedIn] = useState(null)
    return <Auth.Provider value={{registeredUsers, setRegisteredUsers, loggedIn,setLoggedIn}} >{children}</Auth.Provider>
}