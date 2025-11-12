import React from 'react'
import Avatar from 'react-avatar'
import { CiHeart } from "react-icons/ci";
import { CiBookmark } from "react-icons/ci";
import { FaRegComment } from "react-icons/fa";

function Tweet() {
  return (
    <>
        <div className='border-b border-gray-200'>
            <div className='flex px-4 py-4'>
                <div className=''>
                    <Avatar src='https://pbs.twimg.com/profile_images/1364807128683143168/Q2hcCtVT_400x400.jpg' size="40" round={true} />
                </div>
                <div className='ml-2 w-full'>
                    <div className='flex items-center'>
                        <h1 className='font-bold'>Abhishek</h1>
                        <p className='text-gray-500 text-sm ml-1'>@abhishekverma006 , 1m</p>
                    </div>
                    <div>
                        <p>
                            This website version of twiiter design and coded by Abhishek Verma
                        </p>
                    </div>
                    <div className='flex justify-between my-3'>
                        <div className='flex items-center'>
                            <div className='p-2 hover:bg-gray-200 rounded-full cursor-pointer'>
                                <FaRegComment size={'20px'}/>
                            </div>
                            <p>0</p>
                        </div>
                        <div className='flex items-center '>
                            <div className='p-2 hover:bg-red-200 rounded-full cursor-pointer'>
                                <CiHeart size={'24px'}/>
                            </div>
                            <p>0</p>
                        </div>
                        <div className='flex items-center'>
                            <div className='p-2 hover:bg-yellow-200 rounded-full cursor-pointer'>
                                <CiBookmark  size={'24px'}/>
                            </div>
                            <p>0</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default Tweet