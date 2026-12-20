import React, { useContext, useEffect, useState } from 'react'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import { MyStore } from './context/MyContext'
import axios from 'axios'

const App = () => {
  // console.log("app");
  const [count, setCount] = useState(0)
  const [toggle, setToggle] = useState(true)
  const [apiData, setapiData] = useState(null)
  console.log(apiData);
  
  
  let getData = async()=>{
    let res = await axios.get("https://fakestoreapi.com/products")
    setapiData(res.data)
  }
useEffect(()=>{
  getData()
},[])  
  return (
    <div>
      <h1>count is {count}</h1>
      <button onClick={()=>setCount(count+1)}>Increment</button>
      <button onClick={()=>setToggle((prev)=> !prev)}>Change Toggle state</button>

    {/* <ContextProvider>
      <Home/>
      
      
    </ContextProvider> */}

      {
        toggle ? <Contact/> : <About/>
      }
    </div>
  )
}

export default App