"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";

const Marquee = () => {
  const autoScroll = React.useRef<ReturnType<typeof AutoScroll> | null>(null);
  if (!autoScroll.current) {
    autoScroll.current = AutoScroll({
      speed: 1.1,
      startDelay: 0,
      stopOnInteraction: false,
      stopOnMouseEnter: false,
    });
  }

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, dragFree: true, align: "start" },
    [autoScroll.current]
  );

  useEffect(() => {
    if (!emblaApi) return;
    autoScroll.current?.play?.();
  }, [emblaApi]);

  const baseItems = [
    "/carousel/1.webp",
    "/carousel/2.webp",
    "/carousel/3.webp",
    "/carousel/4.webp",
    "/carousel/5.webp",
  ];

  const items = [
    ...baseItems,
    ...baseItems,
    ...baseItems,
    ...baseItems,
    ...baseItems,
    ...baseItems,
    ...baseItems,
    ...baseItems,
  ];

  return (
    <div className="embla w-full py-4 text-gray-400 text-sm lg:text-lg gap-5">
      <div ref={emblaRef} className="embla__viewport overflow-hidden ">
        <div className="embla__container flex items-start gap-5 lg:gap-5">
          {items.map((item, index) => (
            <div key={`${index}`} className="embla__slide flex-none">
              <div
                className={`relative h-80 w-52 overflow-hidden rounded-lg ${index % 2 === 0 ? "mt-2" : "mt-16"
                  }`}
              >
                <Image
                  src={item}
                  alt="Partner logo"
                  fill
                  className="rounded-2xl object-cover"
                  sizes="480px"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marquee;