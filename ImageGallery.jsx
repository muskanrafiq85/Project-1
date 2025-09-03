
import React from 'react';
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import img6 from "../assets/img6.jpg";
import img7 from "../assets/img7.jpg";
import img8 from "../assets/img8.jpg";
import img9 from "../assets/img9.jpg";

const ImageGallery = () => {
  return (
    <div className='bg-black min-h-screen px-4 py-8'>
      <h1 className='text-white font-sans border-b-2 border-white pb-4 mx-auto text-4xl w-64 text-center mb-8 mt-20 '>
        <i>Image Gallery</i>
      </h1>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
        <img src={img1} alt="img1" className='w-full h-56 object-cover hover:scale-105 transition duration-300 rounded-md brightness-50' />
        <img src={img2} alt="img2" className='w-full h-56 object-cover hover:scale-105 transition duration-300 rounded-md border border-white' />
        <img src={img3} alt="img3" className='w-full h-56 object-cover hover:scale-105 transition duration-300 rounded-md brightness-50' />
        <img src={img4} alt="img4" className='w-full h-56 object-cover hover:scale-105 transition duration-300 rounded-md brightness-50' />
        <img src={img5} alt="img5" className='w-full h-56 object-cover hover:scale-105 transition duration-300 rounded-md brightness-50' />
        <img src={img6} alt="img6" className='w-full h-56 object-cover hover:scale-105 transition duration-300 rounded-md brightness-50' />
        <img src={img7} alt="img7" className='w-full h-56 object-cover hover:scale-105 transition duration-300 rounded-md brightness-50' />
        <img src={img8} alt="img8" className='w-full h-56 object-cover hover:scale-105 transition duration-300 rounded-md brightness-50' />
        <img src={img9} alt="img9" className='w-full h-56 object-cover hover:scale-105 transition duration-300 rounded-md brightness-50' />
      </div>
    </div>
  );
};

export default ImageGallery;
