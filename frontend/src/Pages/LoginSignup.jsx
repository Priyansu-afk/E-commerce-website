import React, { useState } from "react";

import "./CSS/LoginSignup.css"; // Assuming you have a CSS file for styling
const LoginSignup = () => {
  const [state, setState] = useState("Login");
const[formData,setFormData]=useState({
  username:"",
  password:"",
  email:""
})

const  changeHandler=(e)=>{
   setFormData({...formData,[e.target.name]:e.target.value})
}


  const login=async()=>{
   console.log("login function Excuted",formData);
     let responseData;
   await fetch("http://localhost:4000/login",{
    method:"POST",
    headers:{
      Accept:"application/form-Data",
      "Content-Type":"application/json"
    },
    body:JSON.stringify(formData)
   }).then((response)=>response.json()).then((data)=>responseData=data)
   if(responseData.success){
    localStorage.setItem("auth-token",responseData.token);
    window.location.replace("/");
   }else{
    alert(responseData.errors);
   }
  }

  const signup=async()=>{
   console.log("signup function Excuted",formData);
   let responseData;
   await fetch("http://localhost:4000/signup",{
    method:"POST",
    headers:{
      Accept:"application/form-Data",
      "Content-Type":"application/json"
    },
    body:JSON.stringify(formData)
   }).then((response)=>response.json()).then((data)=>responseData=data)
   if(responseData.success){
    localStorage.setItem("auth-token",responseData.token);
    window.location.replace("/");
   }else{
    alert(responseData.errors);
   }
  }
  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>{state === "Login" ? "Welcome Back" : "Create Account"}</h1>
        <div className="loginsignup-fields">
          {state === "Sign Up" && (
            <input 
              name="username" 
              value={formData.username} 
              onChange={changeHandler} 
              type="text" 
              placeholder="Enter your full name" 
              autoComplete="name"
            />
          )}
          <input 
            name="email" 
            value={formData.email} 
            onChange={changeHandler} 
            type="email" 
            placeholder="Enter your email address" 
            autoComplete="email"
          />
          <input 
            name="password" 
            value={formData.password} 
            onChange={changeHandler} 
            type="password" 
            placeholder="Enter your password" 
            autoComplete={state === "Login" ? "current-password" : "new-password"}
          />
        </div>
        <button onClick={() => {state === "Login" ? login() : signup()}}>
          {state === "Login" ? "Login" : "Sign Up"}
        </button>
        {state === "Sign Up" ? (
          <p className="loginsignup-login">
            Already have an account? <span onClick={() => setState("Login")}>Login here</span>
          </p>
        ) : (
          <p className="loginsignup-login">
            Don't have an account? <span onClick={() => setState("Sign Up")}>Sign up</span>
          </p>
        )}

        <label className="loginsignup-agree">
          <input type="checkbox" id="agree-terms" />
          <p>By continuing, I agree to the terms of use & privacy policy</p>
        </label>
      </div>
    </div>
  );
};

export default LoginSignup;
