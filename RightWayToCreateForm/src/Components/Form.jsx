import React, { useState } from 'react';
import './Form.css'; // Optional: You can remove this if not using custom styles

function Form() {
  const[user,setUser]=useState({
    firstName:"",
    lastName:"",
    email:"",
    phoneNumber:"",
    password:""
    })
    const inputHandleChange=(e)=>{
      const{name,value}=e.target;
    setUser((prev)=>({...prev,[name]:value}));
  }

  const handleFormSubmit=(event)=>{
    event.preventDefault();
    console.log(user);
   }    

return (
    <form onSubmit={handleFormSubmit}>
      <div className='container'>
        <h1>Sign Up</h1>
        <p>Fill in this form to create an account</p>

        <label>
          <b>First Name</b>
          <input
            type="text"
            name="firstName"
            placeholder="Enter First Name"
            value={user.firstName}
            onChange={inputHandleChange}
            required
          />
        </label>

        <label>
          <b>Last Name</b>
          <input
            type="text"
            name="lastName"
            placeholder="Enter Last Name"
            value={user.lastName}
            onChange={inputHandleChange}
            required
          />
        </label>

        <label>
          <b>Email</b>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={user.email}
            onChange={inputHandleChange}
            required
          />
        </label>

        <label>
          <b>Phone</b>
          <input
            type="text"
            name="phoneNumber"
            placeholder="Enter Phone Number"
            value={user.phoneNumber}
            onChange={inputHandleChange}
            required
          />
        </label>

        <label>
          <b>Password</b>
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={user.password}
            onChange={inputHandleChange}
       
          />
        </label>

        <button type="submit">Submit</button>
    </div>
  </form>
  );
}

export default Form;
