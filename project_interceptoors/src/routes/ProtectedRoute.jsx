import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router'
import { Auth } from '../context/AuthContext'

const ProtectedRoute = () => {

    const {loggedIn, registeredUsers} = useContext(Auth)

    
    if(!loggedIn || !registeredUsers){
        return<Navigate to={"/"} />
    }
  return (
    <Outlet/>
  )
}

export default ProtectedRoute
