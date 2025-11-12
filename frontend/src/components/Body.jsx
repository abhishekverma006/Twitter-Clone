import React from 'react'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Home from '../pages/Home'
import Login from './Login/Login'
import { MainField } from './home'
import Profile from './Profile/Profile'

function Body() {

    const appRouter = createBrowserRouter([
        {
            path: '/',
            element: <Home />,
            children:[
                {
                    path: '/',
                    element: <MainField />
                },
                {
                    path: '/profile',
                    element: <Profile />
                }

            ]   
        },
        {
            path: '/login',
            element: <Login />
        }
    ])
  return (
    <div>
        <RouterProvider router={appRouter}/>
    </div>
  )
}

export default Body