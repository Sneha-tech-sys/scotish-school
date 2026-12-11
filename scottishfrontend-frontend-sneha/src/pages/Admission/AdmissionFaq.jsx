import { IoSchoolSharp } from "react-icons/io5";
import faqimg from "../../assets/images/admission-faq.webp";
import Accordion from "../../components/ui/Accordion";
import { admissionMenuItems } from "../../constants/routes";
import PageLayout from "../../components/layout/PageLayout";
import Seo from "../../components/ui/Seo";
import { useAdmissionPage } from "../../hooks/useAdmissionPage";
import PageState from "../../components/ui/PageState";

import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const AdmissionFaq = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "admission-faq";
  const { data, isLoading, error, refetch } = useAdmissionPage(activeSlug);
  const pageData = getPageData(data, activeSlug);
  useSyncUrlSlug("admission", pageData, activeSlug);

  const bannerData = data?.data?.banners || pageData?.banner || pageData;
  const faqData = data?.data?.faqs || pageData?.faqData || pageData?.faqs || [];

  const admissionFaqItems = (Array.isArray(faqData) ? faqData : []).map((item) => ({
    id: item.id,
    question: item.question,
    answer: item.answer,
  }));

  const admisionFaq = {
    title: {
      line1: bannerData?.name || "Admission",
    },
    subtitle: bannerData?.banner_brief || "",
    icon: <IoSchoolSharp className="hathero fill-water" />,
    image: {
      src: bannerData?.banner_image || faqimg,
      alt: bannerData?.banner_alt || "Admission FAQ",
    },
  };
  return (
    <>
      <Seo
        title={bannerData?.meta_title || pageData?.meta_title}
        description={bannerData?.meta_desc || pageData?.meta_desc}

        image={bannerData?.banner_image || pageData?.banner_image || ""}
        url={window.location.href}
        type="website"
      />
      <PageState loading={isLoading} error={error} onRetry={refetch}>
        <PageLayout
          heroData={admisionFaq}
          menuItems={admissionMenuItems}
          sidebarTitle="Admission"
          leftSideTitle={bannerData?.title || "Age Eligibility Criteria 2026-27:-"}
          leftClassName={"fs-2"}
          leftIconClassName={"fs-2"}
        >
          <Accordion
            items={admissionFaqItems}
            accordionId="admission-faq-accordion"
            className="mt-4"
          />
          <p>
            The school also has a dedicated Career Counseling Department to
            guide students through the process of college selection,
            applications, and admissions—ensuring they are well-prepared for the
            next stage of their academic journey.
          </p>
        </PageLayout>
      </PageState>
    </>
  );
};

export default AdmissionFaq;
