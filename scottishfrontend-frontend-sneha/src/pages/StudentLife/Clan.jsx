import React from "react";
import Hero from "../../components/ui/Hero";
import { IoSchoolSharp } from "react-icons/io5";
import { SchoolLifeMenuItems } from "../../constants/routes";
import PageLayout from "../../components/layout/PageLayout";
import { useSchoolLife } from "../../hooks/usSchoolLife";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";
import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const Clan = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "clan";
  const { data, isLoading, error, refetch } = useSchoolLife(activeSlug);
  const pageData = getPageData(data, activeSlug);
  useSyncUrlSlug("student-life", pageData, activeSlug);
  const learningJourney = pageData?.journey_description?.split("||") || [];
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
  const logoImages =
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

          <div className="clanContent mb-5">
            <h4 className="fs-2 fw-bold mb-3">
              <IoSchoolSharp className="primary-color me-2" />
              {pageData?.gallery_title}
            </h4>
            <div className="row gy-3">
              {logoImages.map((items, index) => (
                <div className="col-md-6 px-2" key={index}>
                  <div className="sprtImgbx position-relative">
                    <div className="hoverImg rounded-0">
                      <img
                        src={items.image}
                        className="w-100 h-100 object-fit-cover rounded-0"
                        alt={pageData?.gallery_names}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            dangerouslySetInnerHTML={{ __html: pageData?.role_description }}
          />

          <div className="d-flex flex-column gap-3">
            <h3 className="fs-5"> {pageData?.journey_title} </h3>
            {learningJourney.map((item, index) => (
              <div key={index} className="classesbox p-3 rounded-2 font-2">
                <div dangerouslySetInnerHTML={{ __html: item }} />
              </div>
            ))}
          </div>
        </PageLayout>
      </PageState>
    </div>
  );
};

export default Clan;
