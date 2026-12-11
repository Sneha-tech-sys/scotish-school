import React from "react";
import PageLayout from "../../components/layout/PageLayout";
import { IoSchoolSharp } from "react-icons/io5";
import Slider from "../../components/ui/Slider";
import { aboutMenuItems } from "../../constants/routes";
import { useAboutPage } from "../../hooks/useAboutPage";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";

const gallerybreakpoints = {
  320: { slidesPerView: 1 },
  576: { slidesPerView: 1 },
  768: { slidesPerView: 2 },
  1024: { slidesPerView: 2 },
};

import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const Motto = () => {
  const { data, isLoading, error, refetch } = useAboutPage("motto");
  const pageData = getPageData(data, "motto");
  useSyncUrlSlug("about", pageData);

  const Hero = {
    image: {
      src: pageData?.banner_image,
      alt: pageData?.banner_alt,
    },
    title: {
      line1: pageData?.name,
    },
    subtitle: pageData?.banner_brief,
    icon: <IoSchoolSharp className="hathero fill-water" />,
    button: {
      text: "Apply Now",
      link: pageData?.banner_btnlink ?? "",
      class: "themebtnOne fade-up border-0",
    },
  };

  const galleryItems =
    pageData?.gallery_images?.map((img) => ({
      img,
      alt: pageData?.gallery_title,
    })) || [];


  return (
    <div className="littleSecretsContainer">
      <Seo
        title={pageData?.meta_title}
        description={pageData?.meta_desc}

        image={pageData?.banner_image || ""}
        url={window.location.href}
        type="website"
      />
      <PageState loading={isLoading} error={error} onRetry={refetch}>
        
        <PageLayout
          heroData={Hero}
          menuItems={aboutMenuItems}
          sidebarTitle="About Us"
          leftSideTitle={pageData?.title}
          leftClassName={"fs-2"}
          leftIconClassName={"fs-2"}
        >
          <div className="content mt-3">
            <div className="littleSecretsImg mb-3">
              <img
                src={pageData?.image}
                className="w-100 h-100 object-fit-cover"
                alt={pageData?.alt}
              />
            </div>
            <div dangerouslySetInnerHTML={{ __html: pageData?.descriptions }} />
          </div>

          <div className="gallerySlider">
            <h4 className="fs-2 fw-bold mb-3">
              <IoSchoolSharp className="primary-color" />{" "}
              {pageData?.gallery_title}
            </h4>
            <Slider
              items={galleryItems}
              customBreakpoints={gallerybreakpoints}
              slideClassName={"galleryCard"}
            />
          </div>
        </PageLayout>
      </PageState>
    </div>
  );
};

export default Motto;
