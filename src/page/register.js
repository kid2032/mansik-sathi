import React, { useContext } from 'react'
import logo from "../assets/lottie/doctorlogo.json";
import { IoChatbubbleEllipses } from "react-icons/io5";
import Lottie from 'react-lottie';
import ThemeContext from '../useContext/createContext';
import {  Link } from 'react-router-dom';
import * as yup from 'yup';
import { ToastContainer, toast } from 'react-toastify';
import { useFormik } from 'formik';
import axios from "axios"
export default function Register() {
    const { state, dispatch } = useContext(ThemeContext)

    const signupSchema = yup.object({
        name: yup.string().min(2).max(25).required("Please enter your name"),
        email: yup.string().min(2).email().nullable().required("Please enter your email"),
        password: yup.string().min(6).required("Please enter your password"),
        confirm_password: yup.string().required("Please enter your confirm password").oneOf(
            [yup.ref("password"), null], "Password must match"
        ),
    });

    const defaultOptions = {
        loop: true,
        autoplay: true,
        animationData: logo,
        rendererSettings: {
            preserveAspectRatio: "xMidYMid slice"
        }
    };

    const { values, errors, touched, handleBlur, handleChange, handleSubmit } = useFormik({

        initialValues: {
            name: state.user_name,
            email: state.user_email,
            password: state.user_password,
            confirm_password: state.user_cpassword
        },
        validationSchema: signupSchema,
        onSubmit:async (values) => {

            try {
                const response = await axios.post("http://localhost:5000/user/register", {
                    email:values.email,
                    password: values.password,
                    name: values.name,
                    confirmpassword: values.confirm_password
                }, {
                  
                })

                if (response.data) {
                    
                    alert("Register Successfully")
                }
            } catch (error) {
                alert(error.response.data)
              
            }
        },
    });

    const handleFieldChange = (e) => {
        dispatch({
            type: 'handleUserRegisterFormChange',
            field: e.target.name,
            value: e.target.value
        });
    };

    // const Register = async(e) => {
    //     e.preventDefault();
    //     try {
    //         // const formData = new FormData();
    //         console.log(state.user_email)


    //         const response = await  axios.post("http://localhost:5000/user/register",{
    //             email: state.user_email,
    //             password: state.user_password,
    //             name: state.user_name,
    //             confirmpassword: state.user_cpassword
    //         }, {
    //             // withCredentials: true,
    //             // headers: {
    //             //     'Content-Type': 'multipart/form-data',
    //             // },
    //         })

    //         if(response.data){
    //             alert("Register Successfull")
    //         }
    //     } catch (error) {
    //         alert(error.response.data)
    //     }
    // }
    return (
        <div className="w-screen h-screen bg-slate-100 flex items-center justify-center">
          
            <div className="flex flex-col md:flex-row items-center bg-white p-8 rounded-2xl shadow-lg gap-10 w-[90%] max-w-4xl">

                <div className="w-40 h-40 md:w-48 md:h-48">
                    <Lottie options={defaultOptions} height="100%" width="100%" />
                </div>


                <div className="w-full max-w-md">
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">Create An Account</h2>
                    <p className="text-gray-500 mb-6">Enter your credentials to sign up</p>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <input
                            type="text" name='name' value={values.name} onChange={(e) => {
                                handleChange(e);
                                handleFieldChange(e);
                            }} onBlur={handleBlur}
                            placeholder="Name"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {touched.name && errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
                        <input
                            value={values.email} name='email'
                            onChange={(e) => {
                                handleChange(e);
                                handleFieldChange(e);
                            }} onBlur={handleBlur}
                            type="email"
                            placeholder="Email"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {touched.email && errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

                        <input
                            value={values.password} name='password'
                            onChange={(e) => {
                                handleChange(e);
                                handleFieldChange(e);
                            }} onBlur={handleBlur}
                            type="password"
                            placeholder="Password"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {touched.password && errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

                        <input name='confirm_password'
                            value={values.confirm_password}
                            onChange={(e) => {
                                handleChange(e);
                                handleFieldChange(e);
                            }} onBlur={handleBlur}
                            type="password"
                            placeholder="Confirm Password"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {touched.confirm_password && errors.confirm_password && <p className="text-red-500 text-sm">{errors.confirm_password}</p>}

                        <div className=' items-center gap-2'>
                            <Link to="/login" className="text-sm  decoration-red-700 underline text-red-600">Already Have An Account?</Link>

                        </div>


                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
                        >
                            Sign Up
                        </button>
                    </form>
                </div>
            </div>
        </div>)
}
