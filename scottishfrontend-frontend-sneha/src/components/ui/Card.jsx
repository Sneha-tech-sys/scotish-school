import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from "react-router-dom";


const Card = ({ image, title, description, link, className = "" }) => {
  return (
    <Link to={link}>
      <div className={`card-item ${className}`}>
        <div className="card-image-wrapper">
          <img src={image} alt={title} className="card-image object-fit-cover" />
        </div>

        <div className="card-content d-flex flex-column p-3 justify-content-between text-white">
          <h2 className="fs-5" dangerouslySetInnerHTML={{ __html: title }} />

        </div>

        {/* <Link to={link} className="hoverContent p-3 d-flex ">
        <div className="content">
          <h2 className="fs-5 text-black" dangerouslySetInnerHTML={{ __html: title }} />
          {description && <p className="card-description" dangerouslySetInnerHTML={{ __html: description }} />}
          {link && (
            <a href={link} className="readbtn">
              Read More
            </a>
          )}
        </div>
        <div className="himg">
          <img
            src={image}
            alt={title}
            className="w-100 h-100 object-fit-cover rounded-3"
          />
        </div>
      </Link> */}

      </div>
    </Link>
  );
};

export default Card;
