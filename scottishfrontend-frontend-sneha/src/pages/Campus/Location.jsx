import React from "react";
import { campusMenuItems } from "../../constants/routes";
import PageLayout from "../../components/layout/PageLayout";
import { useCampusPage } from "../../hooks/useCampusPage";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";
import { IoSchoolSharp } from "react-icons/io5";

import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const Location = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "location";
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

  const mapSrc = pageData?.map_link?.match(/src=["']([^"']+)["']/)?.[1];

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
          <div dangerouslySetInnerHTML={{ __html: pageData?.descriptions }} />

          {mapSrc && (
            <div className="map-wrapper rounded-3">
              <iframe
                src={mapSrc}
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title={pageData?.name || "Location map"}
              />
            </div>
          )}
        </PageLayout>
      </PageState>
    </div>
  );
};

export default Location;
