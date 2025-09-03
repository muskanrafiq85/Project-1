
import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Nav = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className='bg-gradient-to-r from-cyan-500 to-blue-500 border-b-2 border-white fixed z-50 w-[100vw] animate-pulse'>
      {/* Top Bar */}
      <div className='flex items-center justify-between px-6 py-5'>
        <h1 className='text-xl font-serif text-white'><i>MUSKAN RAFIQ TECHNICAL</i></h1>

        {/* Hamburger Button for Mobile */}
        <div className='md:hidden text-white text-2xl cursor-pointer' onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </div>

        {/* Desktop Menu */}
        <div className='hidden md:flex gap-x-8 items-center text-white'>
          <Link to={"/"}>Home</Link>
          <Link to={"/about"}>About us</Link>
          <Link to={"/services"}>Our Services</Link>
          <Link to={"/gallery"}>Image Gallery</Link>
          <Link to={"/team"}>Our Team</Link>
          <Link to={"/footer"}>Footer</Link>
          <Link to={"/contact"}>
            <button className="border-2 px-5 py-1 bg-[#45BFE3] rounded-md">Contact Us</button>
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className='flex flex-col items-start gap-4 px-6 pb-4 text-white md:hidden'>
          <Link to={"/"} onClick={() => setOpen(false)}>Home</Link>
          <Link to={"/about"} onClick={() => setOpen(false)}>About us</Link>
          <Link to={"/services"} onClick={() => setOpen(false)}>Our Services</Link>
          <Link to={"/gallery"} onClick={() => setOpen(false)}>Image Gallery</Link>
          <Link to={"/team"} onClick={() => setOpen(false)}>Our Team</Link>
          <Link to={"/footer"} onClick={() => setOpen(false)}>Footer</Link>
          <Link to={"/contact"} onClick={() => setOpen(false)}>
            <button className="border-2 px-5 py-1 bg-[#45BFE3] rounded-md">Contact Us</button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Nav;
