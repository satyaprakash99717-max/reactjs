import React, { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { usetate } from 'react'
import { AuthContext } from '../context/AuthContextWrapper';
import useAuth from '../hook/useAuth';
import { useSelector } from 'react-redux';

const Navbar = () => {

  const {isLoggedIn,logout,user} = useAuth();

  const [isOpen,setIsOpen]=useState(false);

  const navigate = useNavigate();

  const doctorProfile = useSelector((state) => state.profile.doctorProfile);


  return (
    <nav className="bg-white sticky  top-0 m-0 w-full z-30 border-gray-200  dark:bg-[#214f3d]  dark:border-gray-700">
  <div className="max-w screen-xl flex flex-wrap items-center justify-between mx-auto p-2">
    <a href="#" className="flex items-center space-x-3 rtl:space-x-reverse">
      <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white"
                >
                  <path d="M20.8 7.6a5.5 5.5 0 0 0-9.8-1.3 5.5 5.5 0 0 0-9.8 1.3c0 6.4 9.8 12.8 9.8 12.8S20.8 14 20.8 7.6Z" />
                </svg>
      <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
        Instant Care
      </span>
    </a>
    <div className=" w-full md:block md:w-auto" id="Navbar-dropdown">
      <ul className="flex flex-col font-medium p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white dark:bg-[#214f3d] md:dark:bg-[#214f3d] ">
        <li>
          <NavLink
            to=""
            className={({isActive})=>`block py-2 px-3 rounded-sm md:bg-transparent  md:p-0 ${isActive?"text-blue-500" : "text-white hover:text-green-500"}`
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <button
            id="dropdownNavbarLink"
             onClick={()=> setIsOpen(!isOpen)}
            className={`flex items-center  rounded-sm md:bg-transparent  md:p-0 ${isOpen?'text-white' : "text-white hover:text-green-500"}` }          
            >
            Dropdown
            <svg
              className={`w-2.5 h-2.5 ms-2.5 transition-transform ${isOpen? 'rotate-180':''}`}
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 10 6"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="m1 1 4 4 4-4"
              />
            </svg>
          </button>
          {/* Dropdown menu */}
          <div
            id="dropdownNavbar">
            {isOpen && (<ul
              className="  absolute px-2 py-2 text-sm text-amber-100 dark:bg-[#214f3d]"
            >
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                >
                  Dashboard
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                >
                  Settings
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                >
                  Earnings
                </a>
              </li>
              <div className="py-1">
              <NavLink
                onClick={logout}
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
              >
                Log out
              </NavLink>
            </div>
            </ul>
          )}
            </div>
        </li>
        <li>
          <NavLink
          to="/Services"
           className={({isActive})=>`block py-2 px-3 rounded-sm md:bg-transparent  md:p-0 ${isActive?"text-blue-500" : "text-white hover:text-green-500"}`
            }>
            Admin
          </NavLink>
        </li>
         <li>
          <NavLink
            to="/Contact"
             className={({isActive})=>`block py-2 px-3 rounded-sm md:bg-transparent  md:p-0 ${isActive?"text-blue-500" : "text-white hover:text-green-500"} `}
          >
            Contact
          </NavLink>
        </li>
        <li>

         { !isLoggedIn ? (
            <button
              className={`bg-green-700 text-amber-50 rounded-2xl px-2  hover:bg-green-800 hover:text-green-400` }
            >
              <NavLink 
              to="/login">
               Login
            </NavLink>
           
          </button>
          ) : (
            <>
          <img
          onClick={()=> setIsOpen(!isOpen)}
          id="avatarButton"
          type="button"
          data-dropdown-toggle="userDropdown"
          data-dropdown-placement="bottom-start"
          className="  w-full h-8 rounded-full cursor-pointer bg-cover"
          src={user.image}
          alt="User photo"
        />
        {/* Dropdown menu */}
        {isOpen && (
        <div
          id="userDropdown"
          className="z-50 absolute  right-0 mt-1 mr-2 
            bg-white  divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-green-600 dark:divide-gray-600"
        >
          <div className=" text-sm px-2 py-2 text-gray-900 text-center border-b-2 transition-duration-900 border-b-white dark:text-white">
            <div>{user.name}</div>
            <div className="font-medium truncate"> {user.email} </div>
          </div>
          <ul
            className="py-2 px-2 text-sm  text-gray-700 dark:text-gray-200"
            aria-labelledby="avatarButton"
          >
            <li>
              <a
                href="#"
                className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-green-800 dark:hover:text-white"
              >
                Dashboard
              </a>
            </li>
            <li>
              <a
                href="#"
                className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
              >
                Settings
              </a>
            </li>
          </ul>
          <div className="py-1">
            <a
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
            ><button onClick={logout}
            >Log out</button>
              
            </a>
          </div>
        </div>)}
      </>
                )}
        </li>
       
      </ul>
    </div>
  </div>
</nav>

  )
}

export default Navbar