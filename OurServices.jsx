import React from 'react'
import { TiTick } from "react-icons/ti";
import { ImCross } from "react-icons/im";

const OurServices = () => {
  return (
    <div className='bg-black py-9 px-4'>
      <h1 className='text-white text-4xl sm:text-5xl mx-auto text-center border-b-2 border-white w-fit px-6 py-4 font-sans mt-16 '>
        <i>Our Services</i>
      </h1>

      <div className='grid gap-x-8 mt-14 sm:grid-cols-2 lg:grid-cols-3 items-center '>
        {/* Card 1 */}
        <div className='border rounded-lg py-8 px-6 shadow-lg shadow-white hover:scale-105 transition duration-300 w-96'>
          <h2 className='bg-blue-200 text-white text-2xl sm:text-3xl text-center py-2 font-medium'>
            <i>FREE</i>
          </h2>
          <h1 className='text-white text-5xl py-6 text-center font-serif'><i>Price</i></h1>
          <h3 className='text-white text-xl text-center border-b-2 w-fit mx-auto pb-2 font-bold'>
            <i>$ 0.00 / Month</i>
          </h3>
          <p className='text-white text-sm mt-6 text-center'>
            <i>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit aperiam at magnam alias magni ut eos fuga earum animi.</i>
          </p>

          <div className='text-white font-medium mt-6 space-y-4'>
            <div className='flex justify-between items-center'>
              <p>Get Information</p>
              <TiTick className='w-6 h-6' />
            </div>
            <div className='flex justify-between items-center'>
              <p>Services</p>
              <ImCross />
            </div>
            <div className='flex justify-between items-center'>
              <p>Packages</p>
              <ImCross />
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className='border rounded-lg py-8 px-6 shadow-lg shadow-white hover:scale-105 transition duration-300 w-96 '>
          <h2 className='bg-blue-200 text-white text-2xl sm:text-3xl text-center py-2 font-medium'>
            <i>PROFESSIONAL</i>
          </h2>
          <h1 className='text-white text-5xl py-6 text-center font-serif'><i>Price</i></h1>
          <h3 className='text-white text-xl text-center border-b-2 w-fit mx-auto pb-2 font-bold'>
            <i>$ 50.00 / Month</i>
          </h3>
          <p className='text-white text-sm mt-6 text-center'>
            <i>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit aperiam at magnam alias magni ut eos fuga earum animi.</i>
          </p>

          <div className='text-white font-medium mt-6 space-y-4'>
            <div className='flex justify-between items-center'>
              <p>Get Information</p>
              <TiTick className='w-6 h-6' />
            </div>
            <div className='flex justify-between items-center'>
              <p>Services</p>
              <ImCross />
            </div>
            <div className='flex justify-between items-center'>
              <p>Packages</p>
              <ImCross />
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className='border rounded-lg py-8 px-6 shadow-lg shadow-white hover:scale-105 transition duration-300 w-96'>
          <h2 className='bg-blue-200 text-white text-2xl sm:text-3xl text-center py-2 font-medium'>
            <i>ENTERPRICE</i>
          </h2>
          <h1 className='text-white text-5xl py-6 text-center font-serif'><i>Price</i></h1>
          <h3 className='text-white text-xl text-center border-b-2 w-fit mx-auto pb-2 font-bold'>
            <i>$ 20.00 / Month</i>
          </h3>
          <p className='text-white text-sm mt-6 text-center'>
            <i>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit aperiam at magnam alias magni ut eos fuga earum animi.</i>
          </p>

          <div className='text-white font-medium mt-6 space-y-4'>
            <div className='flex justify-between items-center'>
              <p>Get Information</p>
              <TiTick className='w-6 h-6' />
            </div>
            <div className='flex justify-between items-center'>
              <p>Services</p>
              <ImCross />
            </div>
            <div className='flex justify-between items-center'>
              <p>Packages</p>
              <ImCross />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OurServices
