//rafce
import React from 'react'

const Navbar = () => {
  return (
    <div className='sm:flex items-center gap-x-12 px-10 pt-5 sm:pt-8 bg-green-100'>
       <h1 className='text-4xl font-bold '>Web<span className='text-green-700'>Dev</span></h1> 
       <ul className='flex gap-x-4 text-lg'>
        <li>Home</li>
        <li>Skills</li>
        <li>About</li>
        <li>Projects</li>
       </ul>
    </div>
  )
}

export default Navbar 