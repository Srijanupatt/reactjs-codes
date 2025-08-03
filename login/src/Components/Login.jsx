import React, { useState } from 'react';

function Login() {
  
const[userName,setUser]=useState("");
const[password,setPassword]=useState("");

const handleLogin = (e) => {
    e.preventDefault();
     const loginData={
       userName:userName,
       password:password
     }
    console.log(loginData);
  };

  return (
    <div>
      <h2>Login</h2> 
      <form onSubmit={handleLogin}>
        <div>
          <label>Email:</label>
          <br/>
          <input
            type="text"
            name="userName"
           value={userName}
           onChange={(e)=>setUser(e.target.value)}/>
        </div>

        <div>
          <label>Password:</label><br />
          <input
            type="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            
          
          />
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
