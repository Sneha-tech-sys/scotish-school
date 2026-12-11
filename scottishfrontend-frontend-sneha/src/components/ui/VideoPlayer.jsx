import React, { useState } from "react";
import { HiPlay } from "react-icons/hi2";

const VideoPlayer = ({ thumbnail, videoId, name, text }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const origin = typeof window !== "undefined" ? window.location.origin : "";

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const handleClose = () => {
    setIsPlaying(false);
  };

  const videoThumbnail =
    thumbnail || (videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : "");

  return (
    <div className="video-hero px-0 position-relative">
      {!isPlaying && (
        <>
          <img
            src={videoThumbnail}
            alt={name || "video thumbnail"}
            className="thumb h-100 w-100 object-fit-cover"
          />

          <div className="overlay">
            {text && (
              <div className="testimonial-overlay">
                <h3 className="testimonial-text" dangerouslySetInnerHTML={{ __html: text }} />
              </div>
            )}
            <div className="play-wrapper" onClick={handlePlay}>
              <span className="ripple"></span>
              <span className="ripple delay-1"></span>
              <span className="ripple delay-2"></span>

              <div className="play-btn">
                <HiPlay className="fs-6" />
              </div>
            </div>
          </div>
        </>
      )}

      {isPlaying && videoId && (
        <>
          <iframe
            title={name || "YouTube Video Player"}
            className="video h-100 w-100"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(origin)}`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            style={{ display: "block" }}
          />

          <button
            className="video-close-btn"
            onClick={handleClose}
            aria-label="Close video"
          >
            ✕
          </button>
        </>
      )}
    </div>
  );
};

export default VideoPlayer;
