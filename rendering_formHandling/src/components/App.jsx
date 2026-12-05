import React,{useState} from 'react'

const App = () => {

  const [count, setCount] = useState(0)
  const [user, setUser] = useState(0)
  console.log(user);

  let handleCount = ()=>{
    setCount (count +1)
  }

  let handleName =()=>{
    setUser({name:'Batman'});
  }
   

  return (
    <div>
      
      <h1>Hello</h1>
      <h1>Count is {count}</h1>
      <h1>hero is {user}</h1>
      <button onClick={handleCount}>Count update</button>
      <button onClick={handleName} >Change Name</button>

    </div>
  )
}

export default App