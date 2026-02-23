import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import "swiper/css";
import "swiper/css/navigation";

const newsData = [
    {
        id:1,
        category:"Restaurant",
        title:"History restaurant renovated",
        image:"/images/diningroom.jpeg",
    },
    {
        id:2,
        category:"SPA",
        title:"Benefits of Spa Tratments",
        image:"/images/spa.jpg",
    },
    {
        id:3,
        category:"Bathroom",
        title: "Hotel Bathroom Collection",
        image:"/images/bathroom.jpg",
    },
    {
        id:4,
        category:"Health",
        title:"Benefit of Swimming for Your Health",
        image:"/images/pool.jpg",
    },
    {
        id:5,
        category:"Health",
        title:"Weight loss with fitness health club",
        image:"/images/gym.jpg",
    }
]
const NewsSection = () => {
  return (
     <section className='bg-[#1f1f1f] py-24'>
        <div className='max-w-7xl mx-auto px-6 relative'>
            {/*Heading*/}
            <h2 className='text-white text-5xl font-serif mb-16'>
                Our News

            </h2>
            {/*Navigation Button*/}
            
               
            
            {/*Swiper*/}
            <div className='relative'>
                <Swiper
                modules={[Navigation]}
                spaceBetween={30}
                slidesPerView={1}
                navigation={{
                    nextEl:".news-next",
                    prevEl:".news-prev",
                }}
                breakpoints={{
                    768:{slidesPerView:2},
                    1024:{slidesPerView:3},
                }}
            >
                <div className='absolute inset-0 flex items-center justify-between px-4 z-10 '>
                    <button className='news-prev w-12 h-12 border border-white rounded-full flex items-center justify-center text-white '>
                        <ChevronLeftIcon className="w-5 h-5"/>
                    </button>
                <button className='news-next w-12 h-12 border border-white rounded-full flex items-cener justify-center text-white'>
                    <ChevronRightIcon className="w-5 h-5"/>
                    
                </button>

                </div>

                {newsData.map((item)=>(
                    <SwiperSlide key={item.id}>
                        <div className='relative group'>
                            <div className='relative overflow-hidden'>
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className='w-full h-[520px] object-cover transition duration-700 group-hover:scale-105'
                                />
                                {/*Date*/}
                                <div className='absolute top-6 left-6 border border-white text-white text-center px-4 py-2 text-sm tracking-widest'>
                                    <p>APR</p>
                                    <p className='text-lg'>25</p>
                                </div>

                            </div>
                            {/*Bottom COntent*/}
                            <div className='bg-[#e8e4df] p-8 shadow-lg'>
                                <p className='text-xs tracking-[4px] text-gray-500 mb-3'>
                                    {item.category}
                                </p>
                                <h3 className='text-2xl font-serif text-gray-800 leading-snug'>
                                    {item.title}

                                </h3>

                            </div>

                        </div>
                    </SwiperSlide>
                ))}
                </Swiper>
            </div>
            
            <div className='h-20'></div>

        </div>
     </section>
  )
}

export default NewsSection