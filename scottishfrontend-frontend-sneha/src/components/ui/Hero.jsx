import React, { useEffect, useRef } from "react";
import Button from "./Button";
import useGsapHook from "../../hooks/animationHooks";

const Hero = ({ data, sectionClassName, showOverlay = false }) => {
  const videoRef = useRef(null);
  const titleRef = useGsapHook();
  // console.log("Hero Props:", data);
  useEffect(() => {
    // Handle iOS video playback
    const video = videoRef.current;
    if (video && data.video) {
      // Try to play video on iOS
      const playVideo = () => {
        video.play().catch((error) => {
          console.log("Video autoplay failed:", error);
          // Fallback: show image if video fails to play
          if (data.image) {
            video.style.display = "none";
            const imgElement = video.nextElementSibling;
            if (imgElement && imgElement.tagName === "IMG") {
              imgElement.style.display = "block";
            }
          }
        });
      };

      // Attempt to play video
      playVideo();

      // Also try on user interaction (iOS sometimes requires this)
      const handleUserInteraction = () => {
        playVideo();
        document.removeEventListener("click", handleUserInteraction);
        document.removeEventListener("touchstart", handleUserInteraction);
      };

      document.addEventListener("click", handleUserInteraction);
      document.addEventListener("touchstart", handleUserInteraction);

      return () => {
        document.removeEventListener("click", handleUserInteraction);
        document.removeEventListener("touchstart", handleUserInteraction);
      };
    }
  }, [data.video, data.image]);



  return (
    <section className={`hero-section ${sectionClassName || ""} py-0`}>
      {data.video ? (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          webkit-playsinline="true"
          x5-playsinline="true"
          x5-video-player-type="h5"
          x5-video-player-fullscreen="false"
          className="hero-video object-fit-cover w-100 h-100"
        >
          <source src={data.video.src} type={data.video.type} />
        </video>
      ) : null}
      {data.image ? (
        <img
          src={data.image.src}
          alt={data.image.alt}
          className="hero-img object-fit-cover w-100 h-100"
          style={{
            display: data.video ? "none" : "block",
          }}
        />
      ) : null}

      {showOverlay && <div className="hero-overlay"></div>}

      <div className="hero-content-container">
        <div className="container" ref={titleRef}>
          <div className="row">
            <div className="col-lg-8 col-xl-6">
              {(data.title || data.button) && (
                <div className="hero-content">
                  {data.icon && <div className="haticonhero">{data.icon}</div>}
                  {data.title && (
                    <h1 className="hero-title fade-up">
                      {data.title.line1 && <span className="fade-up" dangerouslySetInnerHTML={{ __html: data.title.line1 }} />}
                      {data.title.line1 && data.title.line2 && <br />}
                      {data.title.line2 && <span className="fade-up" dangerouslySetInnerHTML={{ __html: data.title.line2 }} />}
                      {data.title.highlight && <span className="fade-up highlightY" dangerouslySetInnerHTML={{ __html: data.title.highlight }} />}
                    </h1>
                  )}

                  {data.subtitle && (
                    <p className="hero-p mt-3 fade-up" dangerouslySetInnerHTML={{ __html: data.subtitle }} />
                  )}

                  {data.button && (
                    <Button
                      href={data.button.link}
                      text={data.button.text}
                      className={data.button.class}
                      target={data.button.target || (data.button.link?.startsWith("#") ? "_self" : "_blank")}
                      onClick={data.button.onClick}
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
