import React from 'react'
import axios from 'axios'
import {useState} from 'react' 
import {Link} from "react-router-dom";

const Register = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
  
    const handleSubmit= async (event) =>{
      event.preventDefault()

      try {
        const response = await axios.post("http://localhost:5004/register", {
          name, 
          email,
          password
        })
        console.log(response.data)
      }catch(err) {
        console.log(err)
      }

      setName('')
      setEmail('')
      setPassword('')
    }

  return (
    <div className='flex flex-col items-center justify-center h-screen gap-4'>
        <h1>Register</h1>
          <br/>
        <form onSubmit={handleSubmit} className='flex flex-col'>
          <input 
            type="text" 
            placeholder='Name' 
            value={name} 
            onChange={(e)=>setName(e.target.value)} 
            className='border border-white p-3 rounded-md text-white' />
          <br/>
          <input 
            type="email" 
            placeholder='Email' 
            value={email} 
            onChange={(e)=>setEmail(e.target.value)} 
            className='border border-white p-3 rounded-md text-white' />
          <br/>
          <input 
            type="password" 
            placeholder='Password' 
            value={password} 
            onChange={(e)=>setPassword(e.target.value)} 
            className='border border-white p-3 rounded-md text-white' />
          <br/>
          <button 
            type='submit'
            className='border border-black px-6 py-3 rounded-lg bg-white text-black hover:bg-gray-700 hover:text-white transition duration-100 ease-in-out'
          >Submit</button>
        </form>

        <Link to="/login">Already have an account? Login here!</Link>
    </div>
  )
}

export default Register