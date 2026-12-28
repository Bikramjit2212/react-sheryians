import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router";
import AuthLayout from '../layouts/AuthLayout';
import MainLayout from '../layouts/MainLayout';
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'

const AppRoutes = () => {

    let router = createBrowserRouter([
        {
            path:"/",
            element:<AuthLayout/>,
            children:[
              {
                path:"",
                element:<LoginPage/>
              },
              {
                path:"register",
                element:<RegisterPage/>
              }
            ]
        },
        {
          path:"/main",
          element: <MainLayout/>
        }
    ])
  return (
    <RouterProvider router={router}/>
  )
}

export default AppRoutes
