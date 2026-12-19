import React, { useContext } from 'react'
import { MyStore } from '../context/MyContext'

const Comp4 = ({ data }) => {
    let cd = useContext(MyStore)
    console.log(cd);
    
  return (
    <div>Comp4</div>
  )
}

export default Comp4