import React from 'react';

const Navbar = () => {
  return (
    <div className="navbar shadow-sm px-[20px] sm:px-[80px] bg-white">

      <div className="navbar-start">
        <a className="font-bold text-xl">CS — Ticket System</a>
      </div>


      <div className=" hidden lg:flex flex-1 justify-end">
        <ul className="menu menu-horizontal px-1 flex items-center">
          <li><a href="#">Home</a></li>
          <li><a href="#">FAQ</a></li>
          <li><a href="#">Changelog</a></li>
          <li><a href="#">Blog</a></li>
          <li><a href="#">Download</a></li>
          <li><a href="#">Contact</a></li>
          <li>
            <a
              href="#"
              className="btn text-white ml-2 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] hover:from-[#632EE3] hover:to-[#9F62F2]"
            >
              + New Ticket
            </a>
          </li>
        </ul>
      </div>

      <div className="navbar-end lg:hidden relative">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow absolute right-0"
          >
            <li><a href="#">Home</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Changelog</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Download</a></li>
            <li><a href="#">Contact</a></li>
            <li>
              <a
                href="#"
                className="btn text-white w-full bg-gradient-to-r from-[#632EE3] to-[#9F62F2]"
              >
                + New Ticket
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
