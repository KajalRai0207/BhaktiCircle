import {
  Carousel,
  CarouselContent,
  CarouselItem,

} from "@/components/ui/carousel";

import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

const IntroCarousel = () => {
  const autoplay = useRef(
    Autoplay({
    //   delay: 1000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  );

  const slides = [
    "Welcome to Bhakti Circle",
    "Discover Wisdom",
    "Connect",
    "Daily Inspiration",
    "Begin Your Journey",
     "Welcome to Bhakti Circle",
    "Discover Wisdom",
    "Connect",
    "Daily Inspiration",
    "Begin Your Journey",
     "Welcome to Bhakti Circle",
    "Discover Wisdom",
    "Connect",
    "Daily Inspiration",
    "Begin Your Journey",
  ];

  return (
    <div className="w-full mt-5 py-12 md:py-16 bg-[#efefee]">
      <Carousel
        plugins={[autoplay.current]}
        opts={{
          loop: true, // 🔥 infinite scroll
          align: "start",
        }}
        className="w-full max-w-7xl mx-auto px-4 sm:px-6"
      >
        <CarouselContent className="-ml-4 sm:-ml-6 md:-ml-8">
          {slides.map((title, index) => (
            <CarouselItem
              key={index}
              className="pl-4 sm:pl-6 md:pl-8 basis-[80%] sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
            >
              <div className="h-full rounded-2xl bg-white shadow-md hover:shadow-xl transition duration-300 p-4 sm:p-5 md:p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm sm:text-base md:text-lg font-semibold mb-2">
                    {title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    A space for devotion and spiritual growth
                  </p>
                </div>

                <div className="mt-6 text-xs text-gray-400">0{index + 1}</div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Hide arrows on mobile */}
        {/* <CarouselPrevious className="hidden md:flex -left-16 lg:-left-24 bg-white shadow-md" />
        <CarouselNext className="hidden md:flex -right-16 lg:-right-24 bg-white shadow-md" /> */}
      </Carousel>
    </div>
  );
};

export default IntroCarousel;
