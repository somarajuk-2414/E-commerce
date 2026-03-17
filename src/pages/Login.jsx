import axios from 'axios';
import React, { useState } from 'react'
import { Link } from 'react-router-dom';

export const Login = () => {
  let [user,setuser]=useState({email:"",password:""});
  let handleChange=(e)=>{
    setuser({...user,[e.target.name]:e.target.value});
  }
  let handlesumbit= async(e)=>{
    e.preventDefault();
    if (!user.email || !user.password) {
      alert("all input mandatorly...");
      return;
    }
    try {
      let res =await axios.get(`http://localhost:4040/users?email=${user.email}&password=${user.password}`);
      if (res.data.length===0) {
        alert("user not existed...");
        return;
      }
      if (res.data[0].password!==user.password) {
        alert("invalid password...");
        return;
      }
      localStorage.setItem("user",JSON.stringify(res.data));
      alert("login succesfull...");
      
    } catch (error) {
      
    }

  }
  return (
    <div className='login_container'>
        <h1>welcome to login page</h1>
       <form action="" onSubmit={handlesumbit} className='login_form login'>
         <input type="email" name="email"  placeholder='Enter email address' className='input' onChange={handleChange}/>
          <br />
          <input type="password" name="password" placeholder='Enter password' className='input' onChange={handleChange}/>
          <br />
          <button className='buttons'>Login</button>
          <p style={{marginTop:"1.5vw"}}>click here to <Link to="/reg">register</Link></p>
       </form>
    </div>
  )
}
