import React from "react";
import { IoSchoolSharp } from "react-icons/io5";
import { campusMenuItems } from "../../constants/routes";
import PageLayout from "../../components/layout/PageLayout";
import { useCampusPage } from "../../hooks/useCampusPage";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";

import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const SchoolUniform = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "school-uniform";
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
          {pageData?.union_person_image && (
            <div className="hoverImg d-flex designer border shadow-lg mb-4">
              <img
                src={pageData.union_person_image}
                className="w-100 h-100 object-fit-cover"
                alt={pageData.union_person || pageData.banner_alt}
              />
              <div className="designername position-absolute d-flex flex-column justify-content-center align-items-center">
                {pageData.union_person && (
                  <h4 className="text-white">{pageData.union_person}</h4>
                )}
                {pageData.union_person_role && <p>{pageData.union_person_role}</p>}
              </div>
            </div>
          )}

          {pageData?.descriptions && (
            <div dangerouslySetInnerHTML={{ __html: pageData.descriptions }} />
          )}

          {pageData?.notes && (
            <div
              className="important-note p-3 rounded-2 font-2 mt-5"
              dangerouslySetInnerHTML={{ __html: pageData.notes }}
            />
          )}
        </PageLayout>
      </PageState>
    </div>
  );
};

export default SchoolUniform;
