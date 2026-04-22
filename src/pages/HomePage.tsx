"use client"
import { Icon } from '@iconify/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)
const HomePage = () => {
  const textRef = useRef<HTMLDivElement | null>(null);
  const boldTextRef = useRef<HTMLDivElement | null>(null);


  useEffect(() => {
    if (!textRef.current) return;
    if (!boldTextRef.current) return;

    const tween = gsap.to(textRef.current, {
      y: -120,
      ease: 'none',
      scrollTrigger: {
        trigger: textRef.current,
        start: '60% 60%',
        end: 'bottom top',
        scrub: true,
        // markers: true
      },
    });
    const twin = gsap.to(boldTextRef.current, {
      y: -120,
      ease: 'none',
      scrollTrigger: {
        trigger: textRef.current,
        start: '20% 80%',
        end: 'bottom top',
        scrub: true,
        // markers: true
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      twin.scrollTrigger?.kill();
      tween.kill();
      twin.kill();
    };
  }, []);

  return (
    <section className='relative -mt-20 min-h-[95vh] overflow-hidden '>
      <Image
        src="/img/Landing.webp"
        alt="Landing background"
        fill
        priority
        className='object-cover object-center '
      />
      <div className='absolute inset-0 bg-black/50' />
      <div ref={textRef} className='  z-10 absolute ml-15 lg:ml-120 lg:mt-60 mt-30 text-white justify-center text-center w-50 lg:w-160 font-body tracking-tight font-semibold flex flex-col gap-5'>
        <p className='text-2xl'>We craft beautiful, functional living spaces—from architecture to interiors—tailored to your lifestyle and vision.</p>
        <div className='flex justify-center'>
          <Link href='#' className='inline-flex lg:text-2xl hover:text-gray-400'>
            <span className='inline-flex items-center gap-2 border-b border-current pb-1'>
              <span>View Work</span>
              <Icon icon="solar:arrow-down-bold-duotone" height={32} width={32} />
            </span>
          </Link>
        </div>
      </div>

      <div ref={boldTextRef} className='z-10 absolute font-bold lg:font-normal text-4xl lg:text-[200px] mt-160 lg:mt-140 text-center justify-center text-white ml-5 '>Revana Studio®</div>
    </section>
  )
}

export default HomePage