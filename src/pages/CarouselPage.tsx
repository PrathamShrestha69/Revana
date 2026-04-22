import Marquee from '@/components/Marquee'
import React from 'react'

const CarouselPage = () => {
  return (
    <div id="carousel" className='h-auto bg-black flex flex-col overflow-hidden'>
      <Marquee />
      <div className='relative z-30 mt-20 px-6 pb-10 text-center text-white'>
        <h1 className='text-2xl md:text-3xl'>Designing everyday spaces with care.</h1>
        <p className='mx-auto mt-3 max-w-3xl text-lg text-white/85'>Founded in 2018, we've helped over 120 clients transform their homes, gardens, and interiors through thoughtful, lasting design.</p>
      </div>
    </div>
  )
}

export default CarouselPage