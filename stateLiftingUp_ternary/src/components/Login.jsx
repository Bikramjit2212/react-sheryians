import React from 'react'

const Login = ({setToggle}) => {
  return ( 
    <div className='bg-white w-90 p-5 rounded-xl flex flex-col gap-4'>
        <h1>Login</h1>
        <form className='flex flex-col gap-4' action="">
        <input className='p-2 border border-gray-400 rounded' type="text" placeholder='email' />
        <input className='p-2 border border-gray-400 rounded' type="text" placeholder='password' />
        <button className='p-2 bg-green-500 text-white rounded'>Login</button>
    </form>
    <p>No Account? <span onClick={()=>{
      setToggle((prev) => !prev)
    }} className='text-red-600 cursor-pointer'>Register Here</span> </p>
    </div>

  )
}

export default Login