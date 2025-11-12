import React from "react";
import { CiHome } from "react-icons/ci";
import { CiHashtag } from "react-icons/ci";
import { CiSearch } from "react-icons/ci";
import { CiMail } from "react-icons/ci";
import { CiCircleMore } from "react-icons/ci";
import { IoIosNotificationsOutline } from "react-icons/io";
import { CiUser } from "react-icons/ci";
import { Link } from "react-router-dom";

function LeftSideBar() {
  return (
    <>
      <div className="w-[20%]">
        <div>
          <div>
            <img
              width={"24px"}
              className="ml-5"
              src="https://img.freepik.com/free-vector/twitter-new-2023-x-logo-white-background-vector_1017-45422.jpg?size=626&ext=jpg&ga=GA1.1.477174530.1720717592&semt=ais_hybrid"
              alt="twitterLogo"
            />
          </div>
        </div>

        <div className="my-4">
          <Link to='/' className="flex items-center my-2 px-2 py-2 hover:bg-gray-100 rounded-full cursor-pointer">
            <div className="mx-2">
              <CiHome size={'24px'} />
            </div>
            <h1 className="font-semibold text-lg">Home</h1>
          </Link>
          <div className="flex items-center my-2 px-2 py-2 hover:bg-gray-100 rounded-full cursor-pointer">
            <div className="mx-2">
              <CiSearch size={'24px'} />
            </div>
            <h1 className="font-semibold text-lg">Explore</h1>
          </div>
          <div className="flex items-center my-2 px-2 py-2 hover:bg-gray-100 rounded-full cursor-pointer">
            <div className="mx-2">
              <IoIosNotificationsOutline size={'24px'} />
            </div>
            <h1 className="font-semibold text-lg">Notifications</h1>
          </div>
          <div className="flex items-center my-2 px-2 py-2 hover:bg-gray-100 rounded-full cursor-pointer">
            <div className="mx-2">
              <CiMail size={'24px'} />
            </div>
            <h1 className="font-semibold text-lg">Messages</h1>
          </div>
          <Link to='/profile' className="flex items-center my-2 px-2 py-2 hover:bg-gray-100 rounded-full cursor-pointer">
            <div className="mx-2">
              <CiUser size={'24px'} />
            </div>
            <h1 className="font-semibold text-lg">Profile</h1>
          </Link>
          <div className="flex items-center my-2 px-2 py-2 hover:bg-gray-100 rounded-full cursor-pointer">
            <div className="mx-2">
              <CiCircleMore size={'24px'} />
            </div>
            <h1 className="font-semibold text-lg">More</h1>
          </div>
          <div className="">
            <button className="text-lg font-semibold bg-[#1A8CD8] w-full rounded-full hover:bg-blue-600 px-4 py-2 border-none text-white" >Post</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default LeftSideBar;
