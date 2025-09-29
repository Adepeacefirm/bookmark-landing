import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <section className='flex flex-col-reverse lg:flex-row my-30 sm:mt-45 gap-10 sm:gap-15 lg:w-[90%] lg:ml-auto'>
      <div className='w-[80%] mx-auto lg:w-[50%]'>
        <h1 className='text-3xl sm:text-5xl font-medium text-[hsl(229,31%,21%)] text-center lg:text-start'>A Simple Bookmark Manager</h1>
        <p className='text-center text-lg sm:text-md text-[hsl(229,31%,21%)] my-7 sm:w-[86%] sm:mx-auto lg:text-start lg:mx-0 lg:text-base lg:w-[90%]'>A clean and simple interface to organize your favourite websites. Open a new browser tab and see your sites load instantly. Try it for free.</p>
        <div className='flex justify-between sm:justify-center lg:justify-start sm:gap-5'>
            <button className='bg-[hsl(231,69%,60%)] py-2 px-3 text-white rounded-md cursor-pointer hover:bg-transparent hover:outline-1 hover:outline-[hsl(231,69%,60%)] hover:text-[hsl(231,69%,60%)]'>Get it on Chrome</button>
            <button className='bg-[hsl(0,0%,97%)] text-[hsl(229,31%,21%)] hover:outline hover:outline-[hsl(229,31%,21%)] cursor-pointer py-2 px-3 rounded-md'>Get it on Firefox</button>
        </div>
      </div>
      <div className='relative lg:w-[50%]'>
        <div className='bg-[hsl(231,67%,59%)] w-[80%] sm:w-[60%] h-44 sm:h-80 ml-auto rounded-l-full'></div>
        <img className='w-[90%] sm:w-[80%] absolute -top-15 sm:-top-30 lg:-top-18 right-5 sm:right-20' src={assets.hero} alt="hero image" />
      </div>
    </section>
  )
}

export default Hero
