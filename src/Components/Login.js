import React from 'react'
import Header from './Header';
import { useState } from 'react';
const Login = () => {
    
    const [isSignInForm,setIsSignInForm] = useState(true);
    const toggleSignInForm = () =>{
        setIsSignInForm(!isSignInForm);
    };
  return (
    <div>
        <Header/>
        <div className='absolute'>
            <img alt="bg" src="https://assets.nflxext.com/ffe/siteui/vlv3/435e8bb8-7f1b-49cb-8da8-bff997124294/web/IN-en-20260511-TRIFECTA-perspective_ec39852e-0b48-4e8a-b415-dd8376cd83ce_medium.jpg"/>
        </div>
        <div className=''>
        <form className='w-3/12 absolute bg-black p-12 text-white left-0 right-0 my-36 mx-auto rounded-lg bg-transparent-80'>
            <h1 className='font-bold text-3xl py-4'>{isSignInForm ? "Login" : "Signup"}</h1>
            <input type="text" placeholder="Email" className='p-2 mt-2 w-full bg-gray-700'/>
            <input type="password" placeholder="password" className=' w-full p-2 mt-2 bg-gray-700'/>
            {         
            !(isSignInForm) &&   
            (
            <>
            <input type="text" placeholder="Name" className='p-2 mt-2 w-full bg-gray-700'/>
            <input type='number' placeholder='Age' className='p-2 mt-2 w-full bg-gray-700'min="16" max="120"/>
            </>    
            )
            }
            <button type="text" placeholder="Email" className='p-4 mt-4 bg-red-600 w-full rounded-lg'>
                {isSignInForm ? "Login" : "Signup"}
            </button>
            <p className='py-4 cursor-pointer' onClick={toggleSignInForm}>{isSignInForm ? "New to Netflix ? Signup Now" : "Already a user Contune Logging In..."}</p>
        </form>
        </div>
    </div>
  )
}

export default Login;