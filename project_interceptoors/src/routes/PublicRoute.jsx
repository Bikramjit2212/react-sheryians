import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router'
import { Auth } from '../context/AuthContext'

const PublicRoute = () => {

    const {loggedIn, registeredUsers} = useContext(Auth)

    
    if(loggedIn || !registeredUsers){
        return<Navigate to={"/main"} />
    }
  return (
    <Outlet/>
  )
}

export default PublicRoute
