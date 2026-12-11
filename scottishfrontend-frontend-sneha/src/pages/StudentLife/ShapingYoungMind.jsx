import React from "react";
import { IoSchoolSharp } from "react-icons/io5";
import { SchoolLifeMenuItems } from "../../constants/routes";
import PageLayout from "../../components/layout/PageLayout";
import { useSchoolLife } from "../../hooks/usSchoolLife";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";

import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const ShapingYoundMind = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "shaping-young-minds";
  const { data, isLoading, error, refetch } = useSchoolLife(activeSlug);
  const pageData = getPageData(data, activeSlug);
  useSyncUrlSlug("student-life", pageData, activeSlug);

  const heroData = {
    title: {
      line1: pageData?.name,
      // highlight: "Minds",
    },
    subtitle: pageData?.banner_brief,
    icon: <IoSchoolSharp className="hathero fill-water" />,
    image: {
      src: pageData?.banner_image,
      alt: pageData?.banner_alt,
    },
  };

  const galleryNames = pageData?.gallery_names?.split(",") || [];
  const sportsImages =
    pageData?.gallery_images?.map((image, index) => ({
      image,
      title: galleryNames[index] || "",
    })) || [];

  return (
    <div>
      <Seo
        title={pageData?.meta_title}
        description={pageData?.meta_desc}

        image={pageData?.banner_image || ""}
        url={window.location.href}
        type="website"
      />
      <PageState loading={isLoading} error={error} onRetry={refetch}>
        <PageLayout
          heroData={heroData}
          menuItems={SchoolLifeMenuItems}
          sidebarTitle="Student Life"
          leftSideTitle={pageData?.title}
        >
          <div dangerouslySetInnerHTML={{ __html: pageData?.descriptions }} />

          <div className="content">
            <h4 className="fs-2 fw-bold mb-3">
              <IoSchoolSharp className="primary-color me-2" />
              {pageData?.gallery_title}
            </h4>
            <div className="row gy-3">
              {sportsImages.map((item, index) => (
                <div className="col-md-6 px-2" key={index}>
                  <div className="sprtImgbx position-relative">
                    <div className="hoverImg rounded-0">
                      <img
                        src={item.image}
                        className="w-100 h-100 object-fit-cover rounded-0"
                        alt={item.title}
                      />
                    </div>

                    <div className="overlayshade position-absolute bottom-0 start-0 d-flex justify-content-center align-items-center">
                      <h3 className="fs-5 text-white mb-0" dangerouslySetInnerHTML={{ __html: item.title }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </PageLayout>
      </PageState>
    </div>
  );
};

export default ShapingYoundMind;
