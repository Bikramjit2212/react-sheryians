
import React from 'react'

const UserCard = ({ user }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition duration-300">

      {/* User Avatar */}
      <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
        <span className="text-2xl font-bold text-blue-600 uppercase">
          {user.name.firstname.charAt(0)}
        </span>
      </div>

      {/* User Name */}
      <h2 className="text-xl font-bold text-center capitalize text-gray-800">
        {user.name.firstname} {user.name.lastname}
      </h2>

      {/* User Details */}
      <div className="mt-5 space-y-3 text-sm text-gray-600">

        <p>
          <span className="font-semibold text-gray-800">Username:</span>
          {' '}{user.username}
        </p>

        <p>
          <span className="font-semibold text-gray-800">Email:</span>
          {' '}{user.email}
        </p>

        <p>
          <span className="font-semibold text-gray-800">Phone:</span>
          {' '}{user.phone}
        </p>

        <p>
          <span className="font-semibold text-gray-800">City:</span>
          {' '}{user.address.city}
        </p>

        <p>
          <span className="font-semibold text-gray-800">Street:</span>
          {' '}{user.address.street}
        </p>

        <p>
          <span className="font-semibold text-gray-800">Zipcode:</span>
          {' '}{user.address.zipcode}
        </p>

      </div>

      {/* User ID */}
      <div className="mt-5 pt-4 border-t border-gray-200 text-center">
        <span className="text-xs text-gray-400">
          User ID: #{user.id}
        </span>
      </div>

    </div>
  )
}

export default UserCard
