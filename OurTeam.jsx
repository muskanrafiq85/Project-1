
import React from 'react';
import ElonMusk from "../assets/ElonMusk.jpg";
import VCEO from "../assets/VCEO.jpg";
import ManagingDirector from "../assets/ManagingDirector.jpg";

const OurTeam = () => {
  return (
    <div className='bg-black min-h-screen px-4 py-10'>
      <h1 className='text-white font-medium text-4xl mx-auto flex flex-col items-center border-b border-white w-44 py-4 mt-14'>
        <i>Our Team</i>
      </h1>

      {/* Responsive Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-10 max-w-7xl mx-auto'>
        {/* Card 1 */}
        <div className='border-4 border-double flex flex-col items-center rounded-lg hover:scale-105 transition duration-300 hover:border-dotted p-4'>
          <img src={ElonMusk} alt="Elon Musk" className='w-full h-64 object-cover rounded-md' />
          <h1 className='text-pink-400 text-xl font-serif pt-3'><i>Elon Musk</i></h1>
          <h2 className='text-white font-medium text-xl'><i>CEO & Founder</i></h2>
          <p className='text-orange-400 font-medium'><i>Web Developer & Programmer</i></p>
        </div>

        {/* Card 2 */}
        <div className='border-4 border-double flex flex-col items-center rounded-lg hover:scale-105 transition duration-300 hover:border-dotted p-4'>
          <img src={VCEO} alt="Hira Virk" className='w-full h-64 object-cover rounded-md' />
          <h1 className='text-pink-400 text-xl font-serif pt-3'><i>Hira Virk</i></h1>
          <h2 className='text-white font-medium text-xl'><i>VCEO & Planner</i></h2>
          <p className='text-orange-400 font-medium'><i>IT Expert</i></p>
        </div>

        {/* Card 3 */}
        <div className='border-4 border-double flex flex-col items-center rounded-lg hover:scale-105 transition duration-300 hover:border-dotted p-4'>
          <img src={ManagingDirector} alt="Makhrukh Jutt" className='w-full h-64 object-cover rounded-md' />
          <h1 className='text-pink-400 text-xl font-serif pt-4'><i>Makhrukh Jutt</i></h1>
          <h2 className='text-white font-medium text-xl'><i>Managing Director</i></h2>
          <p className='text-orange-400 font-medium'><i>Web Designer</i></p>
        </div>
      </div>
    </div>
  );
};

export default OurTeam;
