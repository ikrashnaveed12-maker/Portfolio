import React from 'react'
import { IoLogoHtml5 } from "react-icons/io5";
import { FaJsSquare } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
const Skill = () => {
  return (
    <div className='px-10 pt-16 bg-gray-100'>
      <h2 className=' text-3xl font-semibold pb-5'>Tech Stack</h2>
      <hr />
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 py-24 px-4'>
      {/* div1 */}
      <div className='md:w-[40vw] lg:w-[28vw]'>
        <IoLogoHtml5 className='text-7xl  text-green-500' />
        <h4 className='font-bold text-xl py-4'>HTML&CSS</h4>
        <p className='text-gray-500 text-justify'>Highly skilled in HTML & CSS, adeptly crafting visually appealing and responsive websites for optimal user experiences.</p>
        </div>
        {/* div2 */}
        <div className='md:w-[40vw] lg:w-[28vw]'>
        <FaJsSquare className='text-7xl  text-green-500' />
        <h4 className='font-bold text-xl py-4'>JavaScript</h4>
        <p className='text-gray-500 text-justify'>Expertise in JavaScript, building interactive and dynamic web applications with a focus on seamless user interactions and functionality</p>
        </div>
        {/* div3 */}
        <div className='md:w-[40vw] lg:w-[28vw]'>
        <FaReact className='text-7xl text-green-500'/>
        <h4 className='font-bold text-xl py-4'>React</h4>
        <p className='text-gray-500 text-justify'>Advanced proficiency in React, developing efficient and interactive front-end applications with a strong emphasis on component-based architecture.</p>
        </div>
    </div>
    </div>
  )
}

export default Skill