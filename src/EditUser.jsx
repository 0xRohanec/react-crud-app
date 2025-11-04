import axios from 'axios'
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate, useParams } from 'react-router-dom'

const EditUser = () => {


  let navigator=useNavigate()

  let[state,setState]=useState({
    fname : "",
    email : ""
  })
  let {fname,email}=state

  let handleChange=(e)=>{
    let {name,value}=e.target
    setState({...state, [name] :value})
  }


  let parameter=useParams()
  let {id}=parameter

  useEffect(()=>{
    axios.get(`http://localhost:4000/student/${id}`)
    .then((response)=>{
      setState(response.data)
    })
  },[])

  let handleSubmit=(e)=>{
    e.preventDefault()
    let payload=state
    axios.put(`http://localhost:4000/student/${id}`,payload)
    navigator('/user')
    toast.success('Updated successfully')
  }

  return (
    <>
    <h2>Edit User</h2>
    <form onSubmit={handleSubmit}>
      <label>First Name</label>
      <input type="text" placeholder='First Name' name='fname' value={fname} onChange={handleChange}
      /><br/>
      <label>Email</label>
      <input type="text" placeholder='Email' name='email' value={email} onChange={handleChange}
      /><br />
      <button>Edit User</button>
    </form>
    </>
  )
}

export default EditUser