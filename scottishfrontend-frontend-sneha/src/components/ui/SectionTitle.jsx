import React, { useEffect } from "react";
import { IoSchoolSharp } from "react-icons/io5";
import useGsapHook from "../../hooks/animationHooks";

const SectionTitle = ({
  tag,
  boldtitle,
  subtitle,
  normaltitle,
  highlighttext,
  className = "text-capitalize",
}) => {
  const titleRef = useGsapHook();

  return (
    <>
      <div className="sectiontitle d-flex gap-2 overflow-hidden" ref={titleRef}>
        <div className="ttsvg">
          <IoSchoolSharp className="haticon fill-water" />
        </div>
        <div>
          <div className="section-tag mb-2">
            {tag && (
              <span
                className={`${className} bg-warning text-black px-3 py-1 rounded d-inline-block`}
                dangerouslySetInnerHTML={{ __html: tag }}
              />
            )}
          </div>
          <h2 className="titleh2 fs-1 text-black fw-normal mb-0 slideUp">
            {normaltitle && (
              <span dangerouslySetInnerHTML={{ __html: normaltitle }} />
            )}{" "}
            {boldtitle && (
              <div
                className="titleh2 fw-bold fs-1 text-black slideUp"
                dangerouslySetInnerHTML={{ __html: boldtitle }}
              />
            )}{" "}
            {highlighttext && (
              <span
                className="hightlightY"
                dangerouslySetInnerHTML={{ __html: highlighttext }}
              />
            )}
          </h2>
          {subtitle && (
            <div
              className="mt-3"
              dangerouslySetInnerHTML={{ __html: subtitle }}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default SectionTitle;
