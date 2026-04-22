"use client"
import React, { useState } from 'react'
import { Icon } from "@iconify/react";

const Navbar = () => {
  const [active, setActive] = useState<boolean>(false)
  const onOpen = () => {
    setActive((prev) => !prev)
  }

  return (
    <div className='relative z-30 w-full'>
      <div className='flex items-center justify-between bg-transparent lg:px-10 px-5 py-5'>
        <h1 className='font-title text-xl font-bold uppercase tracking-tighter text-white'>Revana</h1>
        <button type='button' className='z-30 text-white' onClick={onOpen} aria-label='Toggle menu'>
          {active ? (
            <Icon icon="maki:cross" height={24} width={24} className='text-white' />
          ) : (
            <Icon icon="iconamoon:menu-burger-horizontal-bold" height={24} width={24} className='text-white' />
          )}
        </button>
      </div>

      <div
        className={`absolute right-6 top-full z-20 min-w-48 flex-col gap-3 rounded-md bg-black/90 p-4 text-white ${active ? 'flex' : 'hidden'}`}
      >
        <a href='/' className='hover:text-gray-300'>Home</a>
        <a href='#carousel' className='hover:text-gray-300'>Services</a>
        <a href='#work' className='hover:text-gray-300'>Projects</a>
      </div>
    </div>
  )
}

export default Navbar