import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

export const Register = () => {
    let navigate=useNavigate();
    let[user,setUser]=useState({firstname:"",lastname:"",email:"",password:"",confirmpassword:""});
    let handleChange=(e)=>{
        setUser({...user,[e.target.name]:e.target.value});
    }
    let handleSubmit=async (e)=>{
        e.preventDefault();
        if(!user.firstname || !user.lastname || !user.email ||!user.password || !user.confirmpassword){
            alert("all input mandatory...");
            return;
        }
       try {
         let result=await axios.get(`http://localhost:4040/users?email=${user.email}`);
        if (result.data.length>0) {
            alert("user already exsited...");
            return;
        }
        if (result.data.length===0) {
            let regex=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
            if(!regex.test(user.password)){
                alert("Password must contain 8+ chars, uppercase, lowercase, number, special char.");
                return;
            }
            if (user.password!=user.confirmpassword) {
                alert("invalid confirm password...");
                return;
            }
            let {confirmpassword,...userData}=user;
            axios.post("http://localhost:4040/users",userData);
            alert("registration succesfull...");
            navigate("/login");
        }
        
       } catch (error) {
        console.log(error);
       }
    }
    
    
  return (
    <div className='registartion_container'>
        <h1> welcome to registeration page</h1>
        <form action="" onSubmit={handleSubmit} className='login_form registration'>
            <input type="text" placeholder='Enter first name' onChange={handleChange} name='firstname' className='input'/>
            <br />
            <input type="text" placeholder='Enter last name' onChange={handleChange} name='lastname' className='input'/>
            <br />
            <input type="email" name="email"  placeholder='Enter email address' onChange={handleChange} className='input'/>
            <br />
            <input type="password" name="password" placeholder='Enter password'  onChange={handleChange} className='input'/>
            <br />
            <input type="password" name="confirmpassword" placeholder='Enter confirm password'  onChange={handleChange} className='input'/>
            <br />
            <button className='buttons'>Register</button>
        </form>
    </div>
  )
}
