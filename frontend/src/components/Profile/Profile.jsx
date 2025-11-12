import React from 'react'
import { IoMdArrowBack } from "react-icons/io";
import { Link } from 'react-router-dom';
import Avatar from 'react-avatar';
import { useSelector } from 'react-redux';
import useGetProfile from '../../hooks/useGetProfile';

function Profile() {
  const {user} = useSelector(store=>store.user)
  // custom hooks
  useGetProfile(user?._id);

  return (
    <div className='w-[50%] border-l border-r border-gray-200'>
      <div>
        <div className='flex items-center px-2'>
          <Link to='/'>
            <div className='p-2 rounded-full hover:bg-gray-100 cursor-pointer'>
              <IoMdArrowBack size={'24px'} />
            </div>
          </Link>
          <div className='p-4'>
            <h1 className='text-bold text-lg'>Abhishek Verma</h1>
            <p className='text-sm text-gray-500'>10 posts</p>
          </div>
        </div>
        <img src="https://pbs.twimg.com/profile_banners/957102381036007425/1539919090/600x200" alt="banner" />
        <div className='bg-white p-1 rounded-full absolute top-56 ml-2'>
          <Avatar src='https://pbs.twimg.com/profile_images/1364807128683143168/Q2hcCtVT_400x400.jpg' size="100" round={true} />
        </div>
        <div className='text-right m-4'>
          <button className='px-4 py-2 rounded-full border border-gray-400 hover:bg-gray-200 '>Edit Profile</button>
        </div>
        <div className='m-4'>
          <h1 className='font-bold text-lg'>Abhishek</h1>
          <p className='text-gray-500 text-sm'>@abhishek006</p>
        </div>
        <div className='m-4'>
          <p className='text-sm '>Founder @BhimArmy_BEM, National President @AzadSamajParty, Member of Parliament - Nagina Loksabha Uttar Pradesh</p>
        </div>
      </div>
    </div>
  )
}

export default Profile