import React, { useState } from 'react'

const Web = () => {

  const [formData, setFormData] = useState({});

  // if there is no object created it will create a new object

  console.log("formData:", formData);
  
  const handleChange = (e)=> {
    setFormData({...formData, [e.target.name]: e.target.value})
  }
  

  return (
    <div className='flex flex-col gap-5 w-60'>
      
      {/* this is how we take values from input */}
      <input 
      name='name'
      onChange={ handleChange }
      className='border-2' 
      type="text" 
      placeholder='Name' />

      <input 
      name='email'
      onChange={handleChange }
      className='border-2' 
      type="text" 
      placeholder='Mail' />
      
      <input 
      name='password'
      onChange={handleChange }
      className='border-2' 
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