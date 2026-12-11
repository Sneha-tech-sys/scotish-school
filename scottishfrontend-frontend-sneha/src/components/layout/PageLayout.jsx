import React from "react";
import Hero from "../ui/Hero";
import Sidebar from "../ui/Sidebar";
import CtaCommon from "../ui/CtaCommon";
import { IoSchoolSharp } from "react-icons/io5";
import useGsapHook from "../../hooks/animationHooks";
import { HiPlay } from "react-icons/hi2";

const PageLayout = ({
  heroData,
  children,
  menuItems,
  sidebarTitle,
  leftSideTitle,
  leftClassName,
  leftIconClassName,
  ctaClassName,
  playbtnShow,
}) => {
  const sectionRef = useGsapHook();
  return (
    <div ref={sectionRef} className="pagelayout-main ">
      <div className="position-relative">
        <Hero data={heroData} showOverlay={true} />
        <div
          className={`play-wrapper position-absolute ${playbtnShow || "d-none"}`}
        >
          <span className="ripple"></span>
          <span className="ripple delay-1"></span>
          <span className="ripple delay-2"></span>

          <div className="play-btn cursor-pointer">
            <HiPlay className="fs-6" onClick={() => onPlay(videoId)} />
          </div>
        </div>
      </div>
      <section className="page-layout-section pb-0">
        <div className="container">
          <div className="row flex-column-reverse flex-md-row">
            <Sidebar menuItems={menuItems} title={sidebarTitle} />
            <div className="col-lg-9">
              <div className="innerTitle d-flex align-items-start gap-2">
                <div className="icon">
                  <IoSchoolSharp
                    className={`primary-color fill-water ${leftIconClassName || ""}`}
                  />
                </div>
                <h2 className={`slideUp mb-0 ${leftClassName || "fs-2"}`}>
                  {leftSideTitle}
                </h2>
              </div>
              <div className="pageLayoutLeft-content">{children}</div>
            </div>
          </div>
        </div>
      </section>
      <CtaCommon className={`${ctaClassName || ""}`} />
    </div>
  );
};

export default PageLayout;
