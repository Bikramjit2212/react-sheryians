import React, { useState } from "react";
import { useForm } from "react-hook-form";

const Form = ({ setUsers, setToggle }) => {
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange", // shows the error message instantly
    defaultValues:{
      name:"Pandu",
      email:"abc@gamil.com",
      mobile: 1234567890
    }
  });
  let formSubmit = (data) => {
    console.log(data);
    setUsers((prev) => [...prev, data]); // data getting stored in this data
    reset; //resets the form after submit
    setToggle((prev) => !prev);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <h1 className="text-xl font-bold">Create User</h1>
      <form
        onSubmit={handleSubmit(formSubmit)}
        className="w-90 flex flex-col gap-3 bg-black text-white p-4 rounded border-2 border-black"
      >
        <input
          {...register("name", {
            required: "Name required",
            pattern: {
              value: /^\s*[a-zA-Z]+(?:[ '-][a-zA-Z]+)*$/,
              message: "Give proper name",
            },
          })}
          className="p-2 rounded outline-0 border border-gray-500"
          type="text"
          placeholder="Name"
        />
        {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        <input
          {...register("email", {
            required: "Email required",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, //email regex pattern,
              message: "Enter Correct Email",
            },
          })}
          className="p-2 rounded outline-0 border border-gray-500"
          type="email"
          placeholder="Email"
        />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}

        <input
          {...register("password", {
            required: "password required",
            pattern: {
              value:
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, //password regex pattern,
              message: "Enter Correct Password",
            },
          })}
          className="p-2 rounded outline-0 border border-gray-500"
          type="password"
          placeholder="password"
        />
        {errors.password && (
          <p className="text-red-500">{errors.password.message}</p>
        )}

        <input
          {...register("mobile", {
            required: "Number required",
            minLength: {
              value: 10,
              message: "minimum 10 digits required",
            },
            maxLength: {
              value: 10,
              message: "maximum 10 digits required",
            },
          })}
          className="p-2 rounded outline-0 border border-gray-500"
          type="number"
          placeholder="Mobile"
        />
        {errors.mobile && (
          <p className="text-red-500">{errors.mobile.message}</p>
        )}

        <input
          {...register("image", {
            required: "URL required",
          })}
          className="p-2 rounded outline-0 border border-gray-500"
          type="url"
          placeholder="Image link"
        />
        {errors.image && <p className="text-red-500">{errors.image.message}</p>}

        <button className="text-white bg-blue-700 p-2 rounded-xl cursor-pointer">
          Add User
        </button>
      </form>
    </div>
  );
};

export default Form;
