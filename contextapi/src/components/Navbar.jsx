import React, { useContext } from 'react'
import { myShop } from '../context/MyWeb'

const Navbar = () => {
  let{setIsCartOpen}=useContext(myShop)
  return (
    <div className='text-white rounded bg-black p-5 flex items-center justify-between'>
        <div>logo</div>

        <div className='flex gap-10 text-xl'>
            <p onClick={()=>setIsCartOpen(false)} className='cursor-pointer'>Home</p>

            <p onClick={()=>setIsCartOpen(true)} className='cursor-pointer'>Cart</p>
        </div>
        
        <button>Login</button>
    </div>
  )
}

export default Navbar