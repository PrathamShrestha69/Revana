"use client"

import WorkCard from '@/components/WorkCard'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React, { useEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

const WorkPage = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const titleWrapRef = useRef<HTMLDivElement | null>(null)
  const titleRef = useRef<HTMLHeadingElement | null>(null)

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current || !titleWrapRef.current) return

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top+=16',
      end: 'bottom bottom',
      pin: titleWrapRef.current,
      pinSpacing: false,
      invalidateOnRefresh: true,
    })

    ScrollTrigger.refresh()

    return () => {
      trigger.kill()
    }
  }, [])

  return (
    <div id="work" ref={sectionRef} className='relative lg:min-h-[220vh] min-h-[190vh] bg-white'>
      <div ref={titleWrapRef} className='flex items-center gap-1 pt-3 text-black lg:absolute lg:left-23 lg:top-50 lg:block lg:text-center lg:justify-center'>
        <div className='text-red-700 lg:hidden'>■</div>
        <h1
          ref={titleRef}
          className='tracking-tighter font-bold text-center lg:text-gray-200 lg:text-[200px]'
        >
          Selected Works
        </h1>
      </div>
      <div className='absolute'>
        <div className='mt-10 px-2 lg:ml-30 lg:mt-20'>
          <WorkCard
            title="Willow House"
            desc="Soft, serene interiors designed for relaxed family living."
            img="/card/1.webp"
            year="2025" />
        </div>
      </div>
      <div className='absolute'>
        <div className='mt-80 px-2 lg:ml-200 lg:mt-100'>
          <WorkCard
            title="Terra Garden"
            desc="A native garden guilt for beauty and year round use."
            img="/card/2.webp"
            year="2024" />
        </div>
      </div>
      <div className='absolute'>
        <div className=' mt-150 px-2 lg:ml-10 lg:mt-190'>
          <WorkCard
            title="Willow House"
            desc="Soft, serene interiors designed for relaxed family living."
            img="/card/3.webp"
            year="2025" />
        </div>
      </div>
      <div className='absolute'>
        <div className='mt-220 px-2 lg:mb-15 lg:ml-180 lg:mt-280'>
          <WorkCard
            title="Willow House"
            desc="Soft, serene interiors designed for relaxed family living."
            img="/card/4.webp"
            year="2025" />
        </div>
      </div>
    </div>
  )
}

export default WorkPage