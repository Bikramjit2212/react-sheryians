import React from 'react'

const Navbar = ({setToggle}) => {
  return (
    <div className='p-4 rounded flex items-center justify-between bg-black text-white'>
        <h1>Users</h1>
        <div className='flex gap-6 font-semibold'>
            <p>Home</p>
            <p>About</p>
            <p>Contact</p>
        </div>
        <button onClick={()=>setToggle((prev)=>!prev)} 
        className='p-2 bg-green-600 cursor-pointer rounded-3xl'>Create User</button>
    </div>
  )
}

export default Navbar