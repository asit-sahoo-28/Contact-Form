import React, { useState } from 'react'
import "./Contact.css"
const Contact = () => {
     
    const [formData,setFormData]=useState({name:"",email:"",message:""});
    const [error,setError]=useState("");
    const [submitted,setSubmitted]=useState(false);

    const handleChange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value});
    };

    const handleSubmit=(e)=>{
        e.preventDefault();

        if(!formData.name || !formData.email || !formData.message){
            setError("All fields are required");
            return;
        }

    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)){
        setError("invalid email format");
        return;
    }
    setSubmitted(true);
    setError("");

    };
  if(submitted){
    return <h2>Thank you,{formData.name}! We got your messgae.</h2>
  }

  return (
   <form onSubmit={handleSubmit}>
    {error && <p style={{color:"red"}}>{error}</p>}
    <div>
        <input type="text" 
        name='name'
        placeholder='Enter your name'
        value={formData.name}
        onChange={handleChange}
        />
    </div>
    <div>
       <input type="email" 
        name='email'
        placeholder='Enter your email'
        value={formData.email}
        onChange={handleChange}
        />
    </div>
    <div>
        <textarea
        name='message'
        placeholder='write your message'
        value={formData.message}
        onChange={handleChange}
        />
    </div>
    <button type='submit'>Send</button>
   </form>
  )
}

export default Contact