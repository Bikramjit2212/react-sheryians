import React, { useState } from 'react'

const Web = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  })
  

  return (
    <div className='flex flex-col gap-5 w-60'>
      
      {/* this is how we take values from input */}
      <input className='border-2' 
      type="text" 
      placeholder='Name' />

      <input className='border-2' 
      type="text" 
      placeholder='Mail' />
      
      <input className='border-2' 
      type="text" 
      placeholder='Password' />

      <button className='border-2' >Submit</button>

      {/* <h1>Name: {name}</h1>
      <h1>Mail: {mail}</h1>
      <h1>Password: {password}</h1> */}
    </div>
  )
}

export default Web