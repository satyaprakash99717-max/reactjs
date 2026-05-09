import React, { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { usetate } from 'react'

const Navbar = () => {
  const [isOpen,setIsOpen]=useState(false);


  return (
    <nav className="bg-white border-gray-200  dark:bg-[#214f3d]  dark:border-gray-700">
  <div className="max-w screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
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
              className="absolute px-2 py-2 text-sm text-amber-100 dark:bg-[#214f3d]"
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
                to="/Landingpage"
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
              >
                Sign out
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
            to="/Login"
            className={({isActive})=>`block py-2 px-3 rounded-sm md:bg-transparent  md:p-0 ${isActive?"text-blue-500" : "text-white hover:text-green-500"}`
            }>
            Login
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
      </ul>
    </div>
  </div>
</nav>

  )
}

export default Navbar