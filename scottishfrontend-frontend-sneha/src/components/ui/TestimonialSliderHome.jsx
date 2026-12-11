import { useRef, useState } from "react";
import { Modal } from "bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import testi1 from "../../assets/images/testi-1.jpg";
import VideoModal from "./VideoModal";

const TestimonialSlider = ({ items = [] }) => {
  const swiperRef = useRef(null);
  const [activeVideo, setActiveVideo] = useState("");

  const handlePlay = (videoId) => {
    setActiveVideo(videoId);

    const modalEl = document.getElementById("videoModal");
    const modal = new Modal(modalEl);
    modal.show();
  };

  const handleClose = () => {
    setActiveVideo("");
  };

  return (
    <>
      <div
        className="testimonial-container overflow-hidden"
        onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
        onMouseLeave={() => swiperRef.current?.autoplay?.start()}
      >
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={0}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          // centeredSlides={true}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;

            if (items.length < 4) {
              swiper.wrapperEl.classList.add("justify-content-center");
            }
          }}
          breakpoints={{
            320: { slidesPerView: 2 },
            576: { slidesPerView: 2.5 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          className="py-2 justify-content-center "
        >
          {items.map((item) => (
            <SwiperSlide key={item.id} className="p-3">
              <div className="bg-white rounded-3 overflow-hidden">
                <VideoModal
                  thumbnail={item.coverImage}
                  text={item.name}
                  videoId={item.videoId}
                  onPlay={handlePlay}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="modal fade" id="videoModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content bg-dark border-0">
            <div className="modal-body p-0 position-relative">
              <button
                type="button"
                className="btn-close position-absolute top-0 end-0 m-2 bg-white"
                data-bs-dismiss="modal"
                onClick={handleClose}
              ></button>

              {activeVideo && (
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&rel=0`}
                  className="w-100"
                  style={{ height: "450px" }}
                  frameBorder="0"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TestimonialSlider;
