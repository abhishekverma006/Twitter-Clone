import React from 'react'
import Avatar from 'react-avatar'
import { CiImageOn } from "react-icons/ci";

function CreatePost() {
  return (
    <>
        <div className='w-[100%]'>
            <div className=''>
                <div className='flex items-center justify-evenly border-b border-gray-300'>
                    <div className='cursor-pointer hover:bg-gray-200 w-full text-center px-4 py-2'>
                        <h1 className='font-semibold text-gray-600 text-lg'>For You</h1>
                    </div>
                    <div className='cursor-pointer  hover:bg-gray-200 w-full text-center px-4 py-2'>
                        <h1 className='font-semibold text-gray-600 text-lg'>Following</h1>
                    </div>
                </div>
                <div className=''>
                    <div className='flex items-center p-4'>
                        <div>
                            <Avatar src='https://pbs.twimg.com/profile_images/1364807128683143168/Q2hcCtVT_400x400.jpg' size="40" round={true} />
                        </div>
                        <input type="text" placeholder='What is happening?!' className='text-lg w-full outline-none border-none ml-2 ' />
                    </div>
                    <div className='flex items-center justify-between p-4 border-b border-gray-300'>
                        <div>
                            <CiImageOn size={'24px'}/>
                        </div>
                        <button className='bg-[#1A8CD8] border-none px-4 py-1 rounded-full text-lg text-white'>Post</button>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default CreatePost