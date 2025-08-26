import React from 'react'
import { FaJar, FaJugDetergent, FaSquareGithub } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import Mobile from '../assets/images/mobileimage.svg'
import { FaTwitterSquare } from "react-icons/fa";
const Home = () => {
  return (
    <div className='bg-green-100'>
    <div className='flex items-center h-[89vh] pt-24 px-10 justify-between max-w-5xl'>
    <div >
        <h1 className='text-6xl font-bold pb-6 w-72'>I'm Ikrash</h1>
        <h3 className='text-3xl text-gray-500 w-80'>Front-End Developer</h3>
        <p className='py-4 text-gray-500 text-lg w-80'>Turning Ideas Into Interactive Reality</p>
        <div className='flex text-[44px] gap-x-4 text-gray-500'>
        <FaSquareGithub className='hover:text-black transition duration-500' />
        <FaLinkedin className='hover:text-black transition duration-500'/>
        <FaTwitterSquare className='hover:text-black transition duration-500'/>
        </div>
    </div>
    <img src={Mobile} alt="" className='w-80 hidden md:block lg:w-[400px]'  />
    </div>
    </div>
  )
}

export default Home