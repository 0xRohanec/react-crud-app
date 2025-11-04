import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

const Layout = () => {
  return (
    <>
    <Toaster/>
    <h2>Crud Operation</h2>
    <ul>
        <li>
            <Link to='/createuser'>Create user</Link>
        </li>
        <li>
            <Link to='/user'>User</Link>
        </li>
    </ul>
    <hr />
    <Outlet/>
    </>
  )
}

export default Layout