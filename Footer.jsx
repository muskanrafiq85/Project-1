
import React from 'react';
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img8 from "../assets/img8.jpg";

const Footer = () => {
  return (
    <div className='bg-black flex flex-col items-center px-4 py-32 h-auto'>
      {/* main section */}
      <div className='w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center py-6'>
        
        {/* Company Info */}
        <div className='max-w-md'>
          <h1 className='text-3xl md:text-4xl font-serif text-blue-400 mb-4'><i>MUSKAN RAFIQ TECHNICAL</i></h1>
          <p className='text-white text-sm md:text-base'><i>
            Lorem Ipsum Dolor Sit Amet, Consectetur adipisicing elit. Nulla rem sapiente optio molestiae sequi aut nisi molestias tempore minima. Voluptatibus maiores repellat consequatur itaque voluptatum delectus perferendis ea tempora dolorum.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Lorem, ipsum dolor.
          </i></p>
        </div>

        {/* Project List */}
        <div>
          <h1 className='text-blue-400 text-3xl md:text-4xl font-serif mb-4'><i>PROJECTS</i></h1>
          <ul className='text-white font-medium text-base md:text-lg space-y-2'>
            <li><i>Software Development</i></li>
            <li><i>Web Development</i></li>
            <li><i>Transport Company</i></li>
            <li><i>Shopping Mall</i></li>
            <li><i>7 Star Hotels</i></li>
          </ul>
        </div>

        {/* Image Gallery */}
        <div className='flex flex-col gap-3'>
          <div className='flex flex-wrap gap-3 justify-center'>
            <img src={img1} alt="" className='w-32 sm:w-40 md:w-44 h-28 sm:h-32 md:h-36 border-4 border-white' />
            <img src={img2} alt="" className='w-32 sm:w-40 md:w-44 h-28 sm:h-32 md:h-36 border-4 border-white' />
          </div>
          <div className='flex flex-wrap gap-3 justify-center'>
            <img src={img3} alt="" className='w-32 sm:w-40 md:w-44 h-28 sm:h-32 md:h-36 border-4 border-white' />
            <img src={img8} alt="" className='w-32 sm:w-40 md:w-44 h-28 sm:h-32 md:h-36 border-4 border-white' />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <p className='text-white text-sm md:text-lg text-center font-serif mt-4 px-2'>
        <i>Copyright © 2022 All Rights Reserved. 
          <span className='border-b-2 border-blue-400 text-blue-400 ml-1'>Design By Muskan</span>
        </i>
      </p>
    </div>
  );
};

export default Footer;
