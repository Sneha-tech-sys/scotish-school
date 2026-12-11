import React from "react";
import { IoSchoolSharp } from "react-icons/io5";
import { SchoolLifeMenuItems } from "../../constants/routes";
import PageLayout from "../../components/layout/PageLayout";
import { HiPlay } from "react-icons/hi2";
import { useSchoolLife } from "../../hooks/usSchoolLife";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";

import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const Sports = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "sports";
  const { data, isLoading, error, refetch } = useSchoolLife(activeSlug);
  const pageData = getPageData(data, activeSlug);
  useSyncUrlSlug("student-life", pageData, activeSlug);

  const heroData = {
    title: {
      line1: pageData?.name,
      // highlight: "Learning",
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
          {/* <h3 className="fs-5 mb-4">Nurturing Young Champions</h3> */}
          <div className="hoverImg mb-3 rounded-0">
            <img
              src={pageData?.image}
              className="w-100 h-100 object-fit-cover rounded-0"
              alt={pageData?.alt}
            />
          </div>

          <div dangerouslySetInnerHTML={{ __html: pageData?.descriptions }} />
          <div className="content">
            <h4 className="fs-2 fw-bold mb-3">
              <IoSchoolSharp className="primary-color me-2" />
              {pageData?.gallery_title}
            </h4>
            <div className="row gy-3">
              {sportsImages.map((items, i) => (
                <div className="col-md-6 px-2">
                  <div className="sprtImgbx position-relative" key={i}>
                    <div className="hoverImg rounded-0">
                      <img
                        src={items.image}
                        className="w-100 h-100 object-fit-cover rounded-0"
                        alt={pageData?.alt}
                      />
                    </div>
                    <div className="overlayshade position-absolute bottom-0 start-0 d-flex justify-content-center align-items-center">
                      <h3 className="fs-5 mb-0 text-white" dangerouslySetInnerHTML={{ __html: items.title }} />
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

export default Sports;
