import { useRef } from "react";
import VideoPlayer from "./VideoPlayer";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css/navigation";
import slide1 from "../../assets/images/growth1.jpg";
import slide2 from "../../assets/images/growth2.jpg";
import slide3 from "../../assets/images/growth3.jpg";
import slide4 from "../../assets/images/growth4.jpg";
import slide5 from "../../assets/images/growth5.jpg";
import slide6 from "../../assets/images/growth6.jpg";
import slide7 from "../../assets/images/growth7.jpg";
import { IoMdArrowBack, IoMdArrowForward } from "react-icons/io";

const GrowthSlider = ({ data = [] }) => {
  const swiperRef = useRef(null);


  return (
    <div
      className="growth-container position-relative"
      onMouseEnter={() => swiperRef.current?.autoplay.stop()}
      onMouseLeave={() => swiperRef.current?.autoplay.start()}
    >
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={30}
        loop={true}
        slidesPerView={1}
        navigation={{
          nextEl: ".swiper-button-prev",
          prevEl: ".swiper-button-next",
        }}
        autoplay={true}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        className=""
      >
        {data.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="gslidecontainer text-white d-flex p-3">
              <div className="img">
                <img
                  src={slide.image}
                  className="w-100 h-100 object-fit-cover"
                  alt=""
                />
              </div>
              <div className="content py-4 ps-3">
                <h3 dangerouslySetInnerHTML={{ __html: slide.name }} />
                <div
                  dangerouslySetInnerHTML={{
                    __html: slide.brief,
                  }}
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <button className="swiper-button-prev">
        <IoMdArrowBack className="text-white arr" />
      </button>
      <button className="swiper-button-next">
        <IoMdArrowForward className="text-white arr" />
      </button>
    </div>
  );
};

export default GrowthSlider;
