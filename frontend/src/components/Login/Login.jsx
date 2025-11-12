import axios from 'axios';
import React, { useState } from 'react'
import { USER_API_END_POINT } from '../../utils/constants.js';
import toast from "react-hot-toast"
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { getUser } from '../../redux/userSlice.js';


function Login() {

  const [isLogin ,setIsLogin] = useState(true);

  const [name , setName] = useState("");
  const [username , setUsername] = useState("");
  const [password , setPassword] = useState("");
  const [email , setEmail] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();


  const submitHandler = async (e)=>{
    e.preventDefault();
    if (isLogin) {
      // login
      try {
        const res = await axios.post(`${USER_API_END_POINT}/login`, { email, password }, {
          headers: {
            'Content-Type': "application/json"
          },
          withCredentials: true
        }); 
        dispatch(getUser(res?.data?.user));
        if(res.data.success){
          navigate("/");
          toast.success(res.data.message);
        }
      } catch (error) {
        toast.success(error.response.data.message);
        console.log(error);
      }
    } else {
      // signup
      try {
        const res = await axios.post(`${USER_API_END_POINT}/register`, { name, username, email, password }, {
          headers: {
            'Content-Type': "application/json"
          },
          withCredentials: true
        }); 
        if(res.data.success){
          setIsLogin(true);
          toast.success(res.data.message);
        }
      } catch (error) {
        toast.success(error.response.data.message);
        console.log(error);
      }
    }
  }


  const loginSignupHandler = () =>{
    setIsLogin(!isLogin);
  }

  return (
    <div className='w-screen h-screen  flex items-center justify-center'>
      <div className='flex items-center justify-evenly w-[80%]'>
        <div>
          <img  width={'500px'} src="https://img.freepik.com/free-vector/twitter-new-2023-x-logo-white-background-vector_1017-45422.jpg?size=626&ext=jpg&ga=GA1.1.477174530.1720717592&semt=ais_hybrid" alt="Logo"  />
        </div>
        <div className=''>
          <div>
            <h1 className='font-bold text-6xl'>Happening Now!</h1>
          </div>
          <h1 className=' mt-4 mb-2 text-2xl font-bold'>{isLogin ? "Login" : "SignUp"}</h1>
          <form onSubmit={submitHandler} className='flex flex-col w-[55%]'>

            {
              !isLogin && (<>
                <input 
                type="text" 
                placeholder='Name'
                value={name}
                onChange={(e)=>setName(e.target.value)}
                className='outline-blue-500 border border-gray-800 px-3 py-2 rounded-full my-1 font-semibold' />

              <input 
              type="text" 
              placeholder='Username'
              value={username}
              onChange={(e)=>setUsername(e.target.value)}
              className='outline-blue-500 border border-gray-800 px-3 py-2 rounded-full my-1 font-semibold'/>

              </>)
            }
           
            <input 
            type="email" 
            placeholder='Email'
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className='outline-blue-500 border border-gray-800 px-3 py-2 rounded-full my-1 font-semibold'/>

            <input 
            type='password' 
            placeholder='Password'
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            className='outline-blue-500 border border-gray-800 px-3 py-2 rounded-full my-1 font-semibold' />

            <button className='bg-[#1A8CD8] rounded-full py-2 text-lg text-white my-4'>{isLogin ? "Login" : "Create Account"}</button>
            <h1>{isLogin ? "Do not have a account?" : "Already have a account?"} <span onClick={loginSignupHandler} className='cursor-pointer font-bold text-lg text-blue-600'>{isLogin ? "SignUp" : "Login"}</span></h1>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login