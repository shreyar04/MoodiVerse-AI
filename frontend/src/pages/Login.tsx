import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
  });
  const { email, password } = inputValue;
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInputValue({
      ...inputValue,
      [name]: value,
    });
  };

  const handleError = (err) =>
    toast.error(err, {
      position: "bottom-left",
    });
  const handleSuccess = (msg) =>
    toast.success(msg, {
      position: "bottom-left",
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:2004/api/login",
        {
          ...inputValue,
        },
        { withCredentials: true }
      );
      console.log(data);
      const { success, message } = data;
      if (success) {
        handleSuccess(message);
        setTimeout(() => {
          navigate("/dashboard");
        }, 1000);
      } else {
        handleError(message);
      }
    } catch (error) {
      console.log(error);
    }
    setInputValue({
      ...inputValue,
      email: "",
      password: "",
    });
  };

  return (


    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-200 to-blue-200">
  <div className="bg-white shadow-lg rounded-2xl p-8 w-96 form_container">
    <h2 className="text-2xl font-semibold text-center mb-6 text-gray-700">
      Login Account
    </h2>

    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="email" className="block mb-1 text-gray-600 font-medium">
          Email
        </label>
        <input
          type="email"
          name="email"
          value={email}
          placeholder="Enter your email"
          onChange={handleOnChange}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="block mb-1 text-gray-600 font-medium"
        >
          Password
        </label>
        <input
          type="password"
          name="password"
          value={password}
          placeholder="Enter your password"
          onChange={handleOnChange}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
      </div>

      <button
        type="submit"
        className="w-full py-3 text-white font-semibold rounded-lg 
                   bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 
                   hover:opacity-90 transition"
      >
        Submit
      </button>

      <span className="block text-center text-sm text-gray-600">
        Dont't have an Account ?{" "}
        <Link to={"/signup"} className="text-indigo-600 font-medium hover:underline">
          Signup
        </Link>
      </span>
    </form>

    <ToastContainer />
  </div>
</div>

  );
};

export default Login;