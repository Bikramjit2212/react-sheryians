
import React, { useContext } from 'react'
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router'
import { Auth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const LoginPage = () => {

  const {registeredUsers,loggedIn, setLoggedIn} = useContext(Auth)
  let navigate = useNavigate()
  let {
      register,
      handleSubmit,
      reset,
      formState: { errors, isValid },
    } = useForm();
  
    
  
    let formSubmit = (data)=>{
      let user = registeredUsers.find((val)=>{
        return val.email === data.email && val.password === data.password
      })
      if(!user){
        toast.error("user not found")
        reset()
        return
      }
      setLoggedIn(user)
      localStorage.setItem('loggedinUser', JSON.stringify(user))
      toast.success('user logged In')
      navigate("/main")
      reset()
    }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Welcome Back!
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Please login to your account
        </p>

        {/* Login Form */}
        <form 
        onSubmit={handleSubmit(formSubmit)}
        className="flex flex-col gap-5">

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <input
              {...register("email", {
                required: "mail is required",
              })}
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
            {errors.email && <p>{errors.email.message}</p>}

          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <input
              {...register("password", {
                required: "password is required",
                minLeghth: {
                  value: 6,
                  message: "Minimum 6 character",
                },
              })}
              type="password"
              placeholder="Create a password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
            {errors.password && <p>{errors.password.message}</p>}

          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300 cursor-pointer"
          >
            Login
          </button>

        </form>

        {/* Register */}
        <p className="text-center text-gray-600 mt-7 text-sm">
          Don't have an account?{" "}
          <button 
          onClick={()=> navigate("/register")}
          className="text-blue-600 font-semibold hover:underline cursor-pointer">
            Register
          </button>
        </p>

      </div>

    </div>
  )
}

export default LoginPage
