import React from "react";
import PageLayout from "../../components/layout/PageLayout";
import { IoSchoolSharp } from "react-icons/io5";
import { admissionMenuItems } from "../../constants/routes";
import CustomPdfViewer from "../../components/ui/PdfViewer";
import { useAdmissionPage } from "../../hooks/useAdmissionPage";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";

import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const FeesStructure = () => {
  const { data, isLoading, error, refetch } = useAdmissionPage("fee-structure");
  const pageData = getPageData(data, "fee-structure");
  useSyncUrlSlug("admission", pageData);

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
    button: {
      text: "Apply Now",
      link: pageData?.banner_btnlink ?? "",
      class: "themebtnOne fade-up border-0",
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

export default FeesStructure;
