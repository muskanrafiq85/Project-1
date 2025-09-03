import React from 'react';
import company from "../assets/company.jpg";

const Aboutus = () => {
  return (
    <div className='bg-black min-h-screen px-4 py-8 pt-24'>
      <h1 className='text-white text-4xl border-b-2 border-white pb-4 w-44 mx-auto mb-10 text-center mt-8'>
        <i>About Us</i>
      </h1>

      <div className='flex flex-col md:flex-row items-center justify-evenly gap-8 lg:gap-12'>
        <img
          src={company}
          alt="Company"
          className='w-full max-w-md h-72 lg:h-80 object-cover border-2 border-dotted'
        />
        
        <p className='text-white font-medium text-justify max-w-4xl px-2'>
          <i>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minima nostrum voluptates aperiam tempore natus. Corrupti aliquid enim reiciendis possimus quae rem voluptates ad. Aliquid minus beatae maiores vel ipsum iure, corporis quam mollitia! Voluptatum optio cupiditate iusto ab mollitia corrupti, nesciunt fugit velit inventore earum dolorem dicta illum quo facilis ratione? Iste autem excepturi, blanditiis a veritatis ab placeat provident? Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta eaque eveniet ut quam ipsum, laboriosam debitis unde possimus natus esse labore illum. Harum dignissimos iusto quam eveniet excepturi officia voluptate. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nemo, sint autem odit nostrum dolorum repellendus fugit at dolores ipsum veniam, molestias obcaecati. Sapiente labore optio quam, reiciendis doloribus sit eum?
          </i>
        </p>
      </div>
    </div>
  );
};

export default Aboutus;
