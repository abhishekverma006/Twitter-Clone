import React from 'react'
import {LeftSideBar, RightSideBar , MainField} from '../components/home/index.js'
import { Outlet } from 'react-router-dom'

function Home() {

  return (
    <>
        <div className='flex justify-between w-[90%] m-auto'>
        <LeftSideBar />
        <Outlet/>
        <RightSideBar />
        </div>
    </>
  )
}

export default Home