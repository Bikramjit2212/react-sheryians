import React, { lazy, Suspense } from 'react'
import RouterProvider, { createBrowserRouter } from 'react-router'
import MainLayouts from '../layouts/MainLayouts'
import App from '../App'
import Contact from '../pages/Contact'
let About = lazy(()=> import('../pages/About'))

const AppRoutes = () => {

    let router = createBrowserRouter([
        {
            path:"/",
            element: <MainLayouts/>,
            children:[
                {
                    path:"",
                    element: <App/>
                },
                {
                    path:"about",
                    element: (
                        <Suspense fallback={<h1>About Loading</h1>} >
                            <About/>
                        </Suspense>
                    )
                },
                {
                    path:"contact",
                    element: <Contact/>
                }
            ]
        }
    ])
  return  <RouterProvider router={router} />
}

export default AppRoutes
