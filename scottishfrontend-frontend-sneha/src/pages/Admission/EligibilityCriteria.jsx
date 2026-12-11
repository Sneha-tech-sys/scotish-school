import React from "react";
import PageLayout from "../../components/layout/PageLayout";
import { IoSchoolSharp } from "react-icons/io5";
import EligibilityTable from "../../components/ui/EligibilityTable";
import { admissionMenuItems } from "../../constants/routes";
import { useAdmissionPage } from "../../hooks/useAdmissionPage";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";

import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const EligibilityCriteria = () => {
  const { data, isLoading, error, refetch } = useAdmissionPage("eligibility-criteria");
  const pageData = getPageData(data, "eligibility-criteria");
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
      link: pageData?.banner_btnlink,
      class: "themebtnOne fade-up border-0",
    },
    };
  

  // const Hero = {
  //   image: {
  //     src: Overviewbanner,
  //     alt: "Core Management Team",
  //   },
  //   title: {
  //     line1: "Eligibility Criteria",
  //   },
  //   subtitle:"Only visionaries tread the rugged mountain trails. Super highways are for the common man. ",
  //   icon: <IoSchoolSharp className="hathero fill-water" />,
  //   button: {
  //     text: "Apply Now",
  //     link: "/admission",
  //     class: "themebtnOne fade-up border-0",
  //   },
  // };
  const html = pageData?.descriptions || "";
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");
  const table = doc.querySelector("table")?.outerHTML || "";
  // Remove table from content
  doc.querySelector("table")?.remove();
  const descriptionWithoutTable = doc.body.innerHTML;

  return (

    <div className="littleSecretsContainer pb-5">
      <Seo
        title={pageData?.meta_title}
        description={pageData?.meta_desc}

        image={pageData?.banner_image || ""}
        url={window.location.href}
        type="website"
      />
      <PageState loading={isLoading} error={error} onRetry={refetch} >
      <PageLayout
        heroData={Hero}
        menuItems={admissionMenuItems}
        sidebarTitle="About Us"
        leftSideTitle={pageData?.title}
        leftClassName={"fs-2"}
        leftIconClassName={"fs-2"}
        ctaClassName={"d-none"}
      >
        <div className="content mt-3">
          <div className="eligibility-page" dangerouslySetInnerHTML={{__html: descriptionWithoutTable}} />
          <EligibilityTable description={pageData?.descriptions} />
        </div>

        
      </PageLayout>
      </PageState>
    </div>
  );
};

export default EligibilityCriteria;
