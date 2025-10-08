import React, { useState } from 'react'
import logo from "../assets/lottie/doctorlogo.json";
import axios from 'axios'
import { IoChatbubbleEllipses } from "react-icons/io5";
import Lottie from 'react-lottie';
import { useNavigate } from 'react-router-dom';
export default function Login() {
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  const [checkbox, setcheckbox] = useState(false)
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: logo,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice"
    }
  };

  const navigate= useNavigate()

  const Login = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:5000/user/login", {
        email: email,
        password: password,
        checked: checkbox
      },
      {
        withCredentials: true // <== important
      }
    );

      if (response.data) {
        alert("Login Successful");
        navigate("/")
        
      }
    } catch (error) {
      alert(error.response?.data || "An error occurred during login");
    }
  };
  return (
    <div className="w-screen h-screen bg-slate-100 flex items-center justify-center">
      <div className="flex flex-col md:flex-row items-center bg-white p-8 rounded-2xl shadow-lg gap-10 w-[90%] max-w-4xl">

        <div className="w-40 h-40 md:w-48 md:h-48">
          <Lottie options={defaultOptions} height="100%" width="100%" />
        </div>


        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome back!</h2>
          <p className="text-gray-500 mb-6">Enter your credentials to sign in</p>

          <form onSubmit={Login} className="space-y-5">
            <input
              type="email"
              value={email}
              onChange={(e) => setemail(e.target.value)}
              placeholder="Email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setpassword(e.target.value)}
              placeholder="Password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" className="accent-blue-500" checked={checkbox}
                onChange={(e) => setcheckbox(e.target.checked)} />
              <label htmlFor="remember" className="text-sm text-gray-600">Keep me logged in</label>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>)
}
