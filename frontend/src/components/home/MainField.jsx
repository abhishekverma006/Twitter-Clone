import React from 'react'
import CreatePost from './CreatePost'
import Tweet from './Tweet'

function MainField() {
  return (
    <>
      <div className='w-[50%] border border-gray-200'>
      <CreatePost />
      <Tweet />
      </div>
    </>
  )
}

export default MainField