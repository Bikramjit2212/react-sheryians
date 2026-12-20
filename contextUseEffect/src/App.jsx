import React, { useContext } from 'react'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import { MyStore } from './context/MyContext'

const App = () => {
  // console.log("app");
  
  return (
    <div>
      Hello 
      <button>increment</button>

    <ContextProvider>
      <Home/>
      
    </ContextProvider>

      <About/>
      <Contact/>
    </div>
  )
}

export default App