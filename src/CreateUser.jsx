import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const CreateUser = () => {

  let navigator=useNavigate()

  let [state,setState]=useState({
    fname : "",
    email: ""
  })

  let {fname,email}=state

  let handleChange=(e)=>{
    let {name,value}=e.target
    setState({...state,[name]:value})
  }

  let handleSubmit=(e)=>{
    e.preventDefault()
    let payload=state
    axios.post("http://localhost:4000/student",payload)
    navigator('/user')
    toast.success("User created successfully")
  }


  return (
    <>
    <h2>Create User</h2>
    <form onSubmit={handleSubmit}>
      <label>First Name</label>
      <input type="text" placeholder='First Name' name='fname' value={fname} onChange={handleChange}/><br/>
      <label>Email</label>
      <input type="text" placeholder='Email' name='email' value={email} onChange={handleChange}/><br />
      <button>Create User</button>
    </form>
    </>
  )
}

export default CreateUser