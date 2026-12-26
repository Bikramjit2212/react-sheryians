import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import AppRoutes from './routes/AppRoutes'

const App = () => {
  return (
    <div className='flex flex-col gap-4'>
      <Navbar/>
      
      <AppRoutes/>
    </div>
  )
}

export default App