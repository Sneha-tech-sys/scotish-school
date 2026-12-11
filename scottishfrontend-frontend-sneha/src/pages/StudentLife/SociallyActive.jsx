import React from "react";
import { IoSchoolSharp } from "react-icons/io5";
import { SchoolLifeMenuItems } from "../../constants/routes";
import PageLayout from "../../components/layout/PageLayout";
import { useSchoolLife } from "../../hooks/usSchoolLife";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";


import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const SociallyActive = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "socially-active";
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

  return (
    <div>
            <Seo
        title={pageData?.meta_title}
        description={pageData?.meta_desc}

        image={pageData?.banner_image || ""}
        url={window.location.href}
        type="website"
      />
      <PageState loading={isLoading} error={error} onRetry={refetch} >
      <PageLayout
        heroData={heroData}
        menuItems={SchoolLifeMenuItems}
        sidebarTitle="Student Life"
        leftSideTitle={pageData?.title}
      >
        {/* <h3 className="fs-5 mb-4 mt-3">Mentors with mission</h3> */}
        <div className="hoverImg mb-3">
          <img
            src={pageData?.image}
            className="w-100 h-100 object-fit-cover"
            alt={pageData?.name}
          />
        </div>
        <div className="content heading-size" dangerouslySetInnerHTML={{__html: pageData?.descriptions}} />
    
      </PageLayout>
      </PageState>
    </div>
  );
};

export default SociallyActive;
