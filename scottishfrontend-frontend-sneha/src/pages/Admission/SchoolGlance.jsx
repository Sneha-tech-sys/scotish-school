import React from "react";
import { useParams } from "react-router-dom";
import PageLayout from "../../components/layout/PageLayout";
import { IoSchoolSharp } from "react-icons/io5";
import gslide1 from "../../assets/images/g-1.webp";
import gslide2 from "../../assets/images/g-2.webp";
import { admissionMenuItems } from "../../constants/routes";
import CustomPdfViewer from "../../components/ui/PdfViewer";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";
import { useAdmissionPage } from "../../hooks/useAdmissionPage";


import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const SchoolGlance = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "school-at-a-glance";
  
  const { data, isLoading, error, refetch } = useAdmissionPage(activeSlug);
  const pageData = getPageData(data, activeSlug);
  useSyncUrlSlug("admission", pageData, activeSlug);

  const Hero = {
    title: {
      line1: pageData?.name,
      // highlight: "Admission",
    },
    subtitle: pageData?.banner_brief,
    icon: <IoSchoolSharp className="hathero fill-water" />,
    image: {
      src: pageData?.banner_image,
      alt: pageData?.banner_alt,
    },
  };

  return (
    <div className="littleSecretsContainer pb-5">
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
          menuItems={admissionMenuItems}
          sidebarTitle="Admission"
          leftSideTitle={pageData?.title}
          leftClassName={"fs-2"}
          leftIconClassName={"fs-2"}
          ctaClassName={"d-none"}
        >
          <div className="content mt-3">
            <CustomPdfViewer pdfUrl={pageData?.pdf} title="Fee Structure" />
          </div>
        </PageLayout>
      </PageState>
    </div>
  );
};

export default SchoolGlance;
