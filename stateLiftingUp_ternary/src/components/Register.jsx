import React, { useState } from 'react'

const Register = ({setToggle, setUsers}) => {

  const [formData, setFormData] = useState({
    name:"BR",
    email:"br@mail.com",
    password:"254102541"
  })


  const handleChange = (e) => {
    let {name,value} = e.target
    setFormData({...formData, [name]:value})
  }

  const handleSubmit = (e)=>{
    e.preventDefault(); //we need to use prevent default otherwise the websit will reload and we cant let that happen
    setUsers((prev)=>[...prev,formData])
    setFormData({
      name: "",
      image: "",
      email:"",
      password:""
    })
  }

  return ( 
    <div className='bg-white w-90 p-5 rounded-xl flex flex-col gap-4'>
        <h1>Register</h1>
        <form onSubmit={handleSubmit} className='flex flex-col gap-4' action="">
        
        <input 
        required
        value={formData.name}
        name='name' 
        onChange={handleChange} className='p-2 border border-gray-400 rounded' type="text" placeholder='name' />

        <input 
        required
        value={formData.image}
        name='image' 
        onChange={handleChange} className='p-2 border border-gray-400 rounded' type="url" placeholder='image' />

        <input 
        required
        value={formData.email}
        name='email' 
        onChange={handleChange} className='p-2 border border-gray-400 rounded' type="text" placeholder='email' />

        <input 
        required
        value={formData.password}
        name='password' 
        onChange={handleChange} className='p-2 border border-gray-400 rounded' type="password" placeholder='password' />
        <button className='p-2 bg-blue-500 text-white rounded'>Register</button>
    </form>
    <p>Account Exists? <span onClick={()=>{
      setToggle((prev) => !prev)
    }} className='text-green-400 cursor-pointer'>Login Here</span> </p>
    </div>

  )
}

export default Register