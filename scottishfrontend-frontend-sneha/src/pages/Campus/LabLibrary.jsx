import React from "react";
import Hero from "../../components/ui/Hero";
import { IoSchoolSharp } from "react-icons/io5";
import vidgbanner from "../../assets/images/vidgallery.webp";
import Sidebar from "../../components/ui/Sidebar";
import { campusMenuItems } from "../../constants/routes";
import PageLayout from "../../components/layout/PageLayout";
import { useCampusPage } from "../../hooks/useCampusPage";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";

const heroData = {
  title: {
    line1:"Lab & ",
    highlight: "Library",
  },
//   subtitle:
//     "A Step in the Right Direction…",
  image: {
    src: vidgbanner,
    alt: "Curriculum",
  },
};

import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const LabLibrary = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "lab-library";
  const { data, isLoading, error, refetch } = useCampusPage(activeSlug);
  const pageData = getPageData(data, activeSlug);
  useSyncUrlSlug("campus", pageData, activeSlug);
  const heroData = {
    title: {
      line1: pageData?.name,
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
      <PageState loading={isLoading} error={error} onRetry={refetch}>
      <PageLayout
        heroData={heroData}
        menuItems={campusMenuItems}
        sidebarTitle="Campus"
        leftSideTitle={pageData?.title}
      >
        {pageData?.descriptions && (
          <div dangerouslySetInnerHTML={{ __html: pageData?.descriptions }} />
        )}
        </PageLayout>
      </PageState>
    
    </div>
  );
};

export default LabLibrary;
