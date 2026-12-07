import React from 'react'

const UserCard = ({user}) => {
  return (
    <div className='p-4 flex flex-col gap-4 border-gray-400 border rounded-2xl bg-white'>
        <div className='w-50 h-50 rounded overflow-hidden'>
            <img className='h-full w-full' src={user.image} alt="" />
        </div>
        <div>
            <h1>{user.name}</h1>
            <h3>{user.email}</h3>
        </div>
        <button>Delete</button>
    </div>
  )
}

export default UserCard