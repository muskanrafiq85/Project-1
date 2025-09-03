
import React from 'react';

const ContactUs = () => {
  return (
    <div className='bg-gray-700 min-h-screen flex flex-col items-center px-4 py-10  '>
      <h1 className='text-white text-3xl text-center border-b-2 border-white w-44 pb-3 mt-16 '>
        <i>Contact Us</i>
      </h1>

      {/* Sub Main */}
      <div className='flex flex-col lg:flex-row items-center justify-center gap-10 w-full max-w-6xl pt-7'>

        {/* Left Side - Text */}
        <div className='bg-black w-full lg:w-1/2 p-6 lg:p-10 rounded-md'>
          <h1 className='text-yellow-300 text-2xl lg:text-3xl font-serif py-4'>
            <i>CONTACT US FORM</i>
          </h1>
          <p className='text-white text-sm leading-relaxed'>
            <i>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem porro quas temporibus ipsa veniam. 
              Natus vel, eos consequatur exercitationem voluptates similique voluptate deserunt eligendi impedit 
              numquam necessitatibus quas quidem debitis doloremque odit consectetur, dicta ex nemo quisquam 
              distinctio. Atque, explicabo. Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </i>
          </p>
        </div>

        {/* Right Side - Form */}
        <div className='bg-white w-full lg:w-1/2 p-6 rounded-md font-serif'>
          <form className='flex flex-col gap-4'>
            <div>
              <label htmlFor="Name"><i>YOUR NAME :</i></label><br />
              <input
                type="text"
                id="Name"
                className='border border-black w-full px-2 py-1 italic'
              />
            </div>

            <div>
              <label htmlFor="email"><i>EMAIL ADDRESS :</i></label><br />
              <input
                type="email"
                id="email"
                className='border border-black w-full px-2 py-1 italic'
              />
            </div>

            <div>
              <label htmlFor="message"><i>MESSAGE :</i></label><br />
              <textarea
                id="message"
                rows="6"
                className='border border-gray-400 w-full px-2 py-2 resize-none italic'
              />
            </div>

            <input
              type="submit"
              value="SUBMIT"
              className='bg-gray-500 rounded-md px-10 py-2 text-white text-lg font-serif border-2 border-black hover:bg-gray-600 transition-all duration-300 w-max self-center mt-4'
            />
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
