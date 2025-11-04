import axios from 'axios'
import React, { Fragment, useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { FaUserEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { Link } from 'react-router-dom';

const User = () => {

    let [student,setStudent]=useState([])

    function getData(){
        axios.get("http://localhost:4000/student")
        .then((response)=>{
            setStudent(response.data)
        })
    }

    useEffect(()=>{
        getData()
    },[])


    let handleDelete=(id)=>{
      axios.delete(`http://localhost:4000/student/${id}`)
      .then(()=>{
        getData()
      })
      toast.success('Data deleted successfully')
    }

  return (
    <>
    <h1>Users</h1>
    <table>
      <thead>
        <tr>
        <th>First name</th>
        <th>Email</th>
        <th>Update</th>
        <th>Delete</th>
        </tr>
      </thead>
      <tbody>
        {
          student.map((value)=>{
            return(
              <tr key={value.id}>
                <td>{value.fname}</td>
                <td>{value.email}</td>
                <td><Link to={`/edituser/${value.id}`}><FaUserEdit/></Link></td>
                <td><span onClick={()=>handleDelete(value.id)}><MdDelete /></span></td>
              </tr>
            )
          })
        }
      </tbody>
    </table>
    </>
  )
}

export default User