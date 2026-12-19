import React, { useState } from 'react'
import Comp1 from './components/Comp1'

const TestComponents = () => {
  const [data, setData] = useState("Central Data")
  return (
    <div>
      All Components
      <Comp1 data={data}/>
    </div>
  )
}

export default TestComponents