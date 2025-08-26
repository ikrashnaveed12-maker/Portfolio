// import React from 'react'
// import computer from '../assets/images/computerimage.svg'
// const About = () => {
//   return (
//     <div className='grid grid-cols-1 md:grid-cols-2 items-center md:gap-x-20 gap-y-14 py-24 px-10'>
//       <img src={computer} alt="" className=' w-80 md:w-96'/>
//       <div className=' w-[80vw] md:w-[40vw] text-justify'>
//       <h2 className='font-semibold text-3xl'>Code And Coffee</h2>
//       <hr className='mb-5 mt-4' />
//       <p className='text-gray-400'>I'm Ikrash, a seasoned web developer with expertise in React and component-based projects. With a year of experience, I've mastered Redux for global state management and wield Axios for seamless data fetching. Let's collaborate and transform your ideas into digital brilliance!</p>
//       </div>
//     </div>
//   )
// }

// export default About


import React from 'react'
import computer from '../assets/images/computerimage.svg'

const About = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-y-10 md:gap-x-16 lg:gap-x-24 px-6 sm:px-10 md:px-16 lg:px-24 py-16 lg:py-24">
      {/* Image Section */}
      <div className="flex justify-center">
        <img 
          src={computer} 
          alt="Computer illustration" 
          className="w-64 sm:w-72 md:w-80 lg:w-96 max-w-full"
        />
      </div>

      {/* Text Section */}
      <div className="text-center md:text-left max-w-2xl mx-auto md:mx-0">
        <h2 className="font-semibold text-2xl sm:text-3xl lg:text-4xl">
          Code And Coffee
        </h2>
        <hr className="my-4 border-gray-300" />
        <p className="text-gray-500 text-sm sm:text-base lg:text-lg leading-relaxed text-justify">
          I'm Ikrash, a seasoned web developer with expertise in React and 
          component-based projects. With a year of experience, I've mastered 
          Redux for global state management and wield Axios for seamless data 
          fetching. Let's collaborate and transform your ideas into digital 
          brilliance!
        </p>
      </div>
    </div>
  )
}

export default About
