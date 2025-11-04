import React from 'react'
import User from './User'
import CreateUser from './CreateUser'
import EditUser from './EditUser'
import Layout from './Layout'
import NotFound from './NotFound'
import './app.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
const App = () => {
 
  let crudpath=createBrowserRouter([
    {
      path: '/',
      element: <Layout/>,
      children: [
        {
        path:'/createuser',
        element : <CreateUser/>
      },
      {
        path:'/edituser/:id',
        element : <EditUser/>
      },
      {
        path:'/user',
        element : <User/>
      },
      {
        path:'*',
        element : <NotFound/>
      }
    ]
    }
  ])

  return (
    <RouterProvider router={crudpath}>
      
    </RouterProvider>
  )
}

export default App