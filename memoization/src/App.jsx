import React, { useCallback, useMemo, useState } from 'react'
import Home from './components/Home'
import About from './components/About'

const App = () => {

  const [count, setCount] = useState(0)
  const [users, setUsers] = useState({name:"BR",id:7} )
  
  let greet = useCallback(() => {
    console.log("Hello");
    // if we dont use useCallback then react memo will break bcz react is rerendering as because we are sending reference data, so to stop rerendering we are assigning the function in greet so that it never changes and gets attached to the function, until we update it wont rerender & change
  },[])
  

  let calculation = useMemo(()=>{
    let sum = 0

    for(let i=0; i<100; i++){
      sum+=1
    }
    return sum
  })
  
  return (
    <div>
      Memoization
      <h2>count is {count}</h2>
      <h2>name is {users.name}</h2>
      <h2>Calculation{calculation}</h2>
      <button onClick={()=>{
        setUsers({...users, name:"Roy"})
      }}>Change Name</button>
      <button onClick={()=>{
        setCount(count+1)
      }}>Inc</button>
      <Home greet={greet} />
      <About greet={greet} />
    </div>
  )
}

export default App
