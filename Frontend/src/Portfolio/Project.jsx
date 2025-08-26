import React from 'react'
import redux from '../assets/images/redux.png'
import { FaGlobe } from "react-icons/fa";
import tour from '../assets/images/tour.png'
import unsplash from '../assets/images/unsplash.png'
const Project = () => {
  return (
    <div className='bg-gray-100 py-20 px-10'>
        <h1 className='text-3xl font-semibold pb-5'>Web Creations</h1><hr />
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-4 mt-16 gap-10'>
        {/* div1 */}
        <div className='md:w-[40vw] lg:w-[28vw] bg-white rounded-xl hover:scale-110 transition duration-500 shadow-lg'>
        <img src={redux} alt="" className='rounded-t-xl '/>
        <div className='py-10 px-4'>
        <h4 className='font-semibold text-xl'>First Project</h4>
        <p className='py-5'>Experience Redux's power in action with this dynamic shopping cart. Add, remove, and adjust item quantities seamlessly while prices and totals update in real-time.</p>
        <FaGlobe className='text-3xl '/>
        </div>
        </div>
        {/* div2 */}
        <div className='md:w-[40vw] lg:w-[28vw] bg-white rounded-xl hover:scale-110 transition duration-500 shadow-lg'>
        <img src={tour} alt="" className='rounded-t-xl '/>
        <div className='py-10 px-4'>
        <h4 className='font-semibold text-xl'>Second Project</h4>
        <p className='py-5'>Explore dynamic content manipulation with this project featuring a card displaying text. Increase word count with a click, revealing more content. Easily remove the card for a streamlined user experience</p>
        <FaGlobe className='text-3xl '/>
        </div>
        </div>
        {/* div3 */}
        <div className='md:w-[40vw] lg:w-[28vw] bg-white rounded-xl hover:scale-110 transition duration-500 shadow-lg'>
        <img src={unsplash} alt="" className='rounded-t-xl '/>
        <div className='py-10 px-4'> 
        <h4 className='font-semibold text-xl'>Third Project</h4>
        <p className='py-5'>Discover stunning visuals with ease using this project powered by the Unsplash API. Utilizing Axios, search for images effortlessly through a sleek search bar interface.</p>
        <FaGlobe className='text-3xl '/>
        </div>
        </div>
        
        </div>
    </div>
  )
}

export default Project;