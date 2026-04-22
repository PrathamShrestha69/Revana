import Image from 'next/image'
import React from 'react'

interface dataType {
  title: String
  desc: String
  img: String
  year: String
}

const WorkCard = ({ title, desc, img, year }: dataType) => {
  return (
    <div className='bg-white shadow-2xl'>
      <div className='p-3'>
        <div className='overflow-hidden rounded-md'>
          <Image
            src={`${img}`}
            className='block transform-gpu transition-transform duration-500 ease-out hover:scale-110'
            alt="khai"
            height={500}
            width={600}
          />
        </div>
        <div className='flex flex-row justify-between mt-2'>
          <div className='flex flex-col'>
            <h1 className='font-bold font-brand'>{title}</h1>
            <p className='font-semibold font-body'>{desc}</p>
          </div>
          <div className='bg-gray-200 h-5 w-10 mt-2 text-center justify-center rounded-3xl text-xs'>
            <p className='mt-0.5 text-gray-500'>{year}</p>
          </div>
        </div>
      </div>

    </div>
  )
}

export default WorkCard