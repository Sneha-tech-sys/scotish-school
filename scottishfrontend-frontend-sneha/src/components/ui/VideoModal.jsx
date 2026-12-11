import React from "react";
import { HiPlay } from "react-icons/hi2";

const VideoModal = ({ thumbnail, videoId, text, onPlay }) => {
  return (
    <div className="video-hero px-0">
      <img
        src={thumbnail}
        alt="thumbnail"
        className="thumb h-100 w-100 object-fit-cover"
      />

      <div className="overlay">
        {text && (
          <div className="testimonial-overlay">
            <h3 className="testimonial-text" dangerouslySetInnerHTML={{ __html: text }} />
          </div>
        )}
        {/* Your play button (UNCHANGED UI) */}
        <div
          className="play-wrapper"
          onClick={() => onPlay(videoId)}
        >
          <span className="ripple"></span>
          <span className="ripple delay-1"></span>
          <span className="ripple delay-2"></span>

          <div className="play-btn">
            <HiPlay className="fs-6" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
