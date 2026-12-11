import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { HiArrowSmallRight, HiArrowSmallLeft } from "react-icons/hi2";


const Slider = ({ slideClassName, customBreakpoints, items = [], slidesPerView }) => {

    const defaultBreakpoints = {
        320: { slidesPerView: 2 },
        576: { slidesPerView: 3 },
        768: { slidesPerView: 3 },
        1024: { slidesPerView: 4 },
    };

    const activeBreakpoints = customBreakpoints || defaultBreakpoints;

    if (!items || items.length === 0) {
        return <p>No items to display</p>
    }

    return (
        <div className="CommonSlider">
            <div className="sliderContainer  position-relative">
                <Swiper
                    modules={[Navigation, Autoplay]}
                    spaceBetween={20}
                    slidesPerView={4}
                    loop={true}
                    navigation={{
                        nextEl: ".swiper-button-next",
                        prevEl: ".swiper-button-prev",
                    }}
                    autoplay={
                        {
                            delay: 2000,
                            disableOnInteraction: false,
                        }
                    }
                    breakpoints={activeBreakpoints}
                    className='py-2 '
                >

                    {items.map((item, index) => {
                        return (
                            <SwiperSlide key={index}>
                            <div className={`${slideClassName || 'logo-card rounded-3 p-2 p-md-3'} bg-white d-flex align-items-center justify-content-center overflow-hidden`}>
                                <img src={typeof item === "string" ? item : item.img} className='w-100 h-100 object-fit-cover' alt={item.alt || "logo"} />
                            </div>
                        </SwiperSlide>
                        )
                    })}

                </Swiper>
                {/* Custom Navigation Buttons */}
                <button
                    className="swiper-button-next" >
                    <HiArrowSmallRight className='text-black left' />
                </button>
                <button
                    className="swiper-button-prev" >
                    <HiArrowSmallLeft className='text-black right' />
                </button>

            </div>
        </div>
    )
}

export default Slider;
