import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { HiArrowSmallRight, HiArrowSmallLeft } from "react-icons/hi2";

// Import affiliation images
// import affa1 from "../../assets/images/affa-1.png";
// import affa2 from "../../assets/images/affa-2.png";
// import affa3 from "../../assets/images/affa-3.png";
// import affa4 from "../../assets/images/affa-4.png";

// const logos = [
//     { id: 1, img: affa1 },
//     { id: 2, img: affa2 },
//     { id: 3, img: affa3 },
//     { id: 4, img: affa4 },
//     { id: 5, img: affa1 },
//     { id: 6, img: affa2 },
//     { id: 7, img: affa3 },
//     { id: 8, img: affa4 },
// ];

const AffiliationSlider = () => {
    return (
        <div className="logo-slider-container">
            <div className="sliderContainer  position-relative">
                <Swiper
                modules={[Navigation, Autoplay]}
                spaceBetween={20}
                slidesPerView={4}
                loop={true}
                navigation={{
        nextEl: ".swiper-button-prev",
        prevEl: ".swiper-button-next",
      }}
                autoplay={
                    {
                        delay: 2000,
                        disableOnInteraction: false,
                    }
                }
                breakpoints={{
                    320: { slidesPerView: 3 },
                    576: { slidesPerView: 2 },
                    768: { slidesPerView: 3 },
                    1024: { slidesPerView: 4 },
                }}

                className='py-2 '
            >

                {logos.map((logo, index) => {
                    return (
                        <SwiperSlide key={index}>
                            <div className="logo-card bg-white rounded-3 p-2 p-md-3 d-flex align-items-center justify-content-center overflow-hidden">
                                <img src={logo.img} className='w-100 h-100 object-fit-contain' alt="" />
                            </div>
                        </SwiperSlide>
                    )

                })}

            </Swiper>
            {/* Custom Navigation Buttons */}
            <button 
                className="swiper-button-next" >
                <HiArrowSmallRight className='text-black' />
            </button>
            <button 
                className="swiper-button-prev" >
              <HiArrowSmallLeft className='text-black' />
            </button>
            
            </div>
        </div>
    )
}

export default AffiliationSlider
