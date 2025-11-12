import React from 'react'
import Avatar from 'react-avatar'
import {CiSearch} from 'react-icons/ci'

function RightSideBar() {
  return (
    <div className='w-[25%]'>
      <div className='flex items-center px-4 py-2 bg-gray-100 rounded-full outline-none w-full text-gray-500'>
        <div className=''>
          <CiSearch size={'24px'}/>
        </div>
        <input className='px-2 bg-transparent outline-none' type="text" placeholder='Search' />
      </div>
      <div className='w-full p-4 my-4 bg-gray-100 rounded-xl'>
        <h1 className='font-bold text-lg'>Who to follow</h1>

        <div className='flex items-center my-2'>
          <div>
            <Avatar src='https://pbs.twimg.com/profile_images/1364807128683143168/Q2hcCtVT_400x400.jpg' size="40" round={true} />
          </div>
          <div className='flex items-center justify-between w-full ml-2'>
            <div>
              <h1>Abhishek</h1>
              <p className='text-gray-500'>@abhi12345678</p>
            </div>
            <div className=''>
              <button className='bg-black text-white px-4 py-1 rounded-full cursor-pointer'>Follow</button>
            </div>
          </div>
        </div>

        <div className='flex items-center my-2'>
          <div>
            <Avatar src='https://pbs.twimg.com/profile_images/1364807128683143168/Q2hcCtVT_400x400.jpg' size="40" round={true} />
          </div>
          <div className='flex items-center justify-between w-full ml-2'>
            <div>
              <h1>Abhishek</h1>
              <p className='text-gray-500'>@abhi12345678</p>
            </div>
            <div className=''>
              <button className='bg-black text-white px-4 py-1 rounded-full cursor-pointer'>Follow</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default RightSideBar