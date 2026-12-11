import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import { BiSolidQuoteLeft } from "react-icons/bi";

const CampusTestimonial = ({ data = [] }) => {
  const swiperRef = useRef(null);
useEffect(() => {
  if (swiperRef.current && data.length) {
    setTimeout(() => {
      swiperRef.current.update();
      swiperRef.current.slideTo(0, 0);
    }, 100);
  }
}, [data]);

  return (
    <div
      className="cmpslidertesticont"
      onMouseEnter={() => swiperRef.current?.autoplay.stop()}
      onMouseLeave={() => swiperRef.current?.autoplay.start()}
    >
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <div className="leftsidetesti">
              <div>
                <BiSolidQuoteLeft className="display-4 quote" />
              </div>
              <h2 className="fs-1 ps-4" dangerouslySetInnerHTML={{ __html: data[0]?.section_title }} />
            </div>
            <div className="navbtns d-none d-md-block position-relative mt-5">
              <button className="swiper-button-prev bg-transparent">
                <GoArrowLeft className="text-black arr" />
              </button>
              <div className="swiper-pagination w-75 m-auto"></div>

              <button className="swiper-button-next bg-transparent">
                <GoArrowRight className="text-black arr" />
              </button>
            </div>
          </div>
          <div className="col-md-8">
            <Swiper
              key={data.length}
              modules={[Navigation, Autoplay, Pagination]}
              spaceBetween={30}
              loop={data.length > 3}
              centeredSlides={false}
              slidesPerView={2.5}
              navigation={{
                nextEl: ".navbtns .swiper-button-next",
                prevEl: ".navbtns .swiper-button-prev",
              }}
              pagination={{
                type: "progressbar",
                el: ".navbtns .swiper-pagination",
              }}
              autoplay={true}
              onSwiper={(swiper) => (swiperRef.current = swiper)}
              breakpoints={{
                320: { slidesPerView: 1 },
                576: { slidesPerView: 1 },
                768: { slidesPerView: 1.5 },
                992: { slidesPerView: 2.5 },
              }}
              className="py-2"
            >
              {data.map((item, slide) => (
                <SwiperSlide key={item.id}>
                  <div className="cmpstesticard text-white p-3 rounded-2">
                    <div className="content d-flex flex-column justify-content-between h-100">
                      <p dangerouslySetInnerHTML={{ __html: item.message }} />

                      <div className="author">
                        <h4 className="fs-6 text-black" dangerouslySetInnerHTML={{ __html: item.name }} />
                        <p dangerouslySetInnerHTML={{ __html: item.person }} />
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampusTestimonial;
