import Accordion from "../../components/ui/Accordion";
import { academicsMenuItems } from "../../constants/routes";
import PageLayout from "../../components/layout/PageLayout";
import Seo from "../../components/ui/Seo";
import PageState from "../../components/ui/PageState";
import { useAcademicsPage } from "../../hooks/useAcademics";
import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";
import { IoSchoolSharp } from "react-icons/io5";
const NurserySchool = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "nursery-school";
  const { data, isLoading, error, refetch } = useAcademicsPage(activeSlug);
  const pageData = getPageData(data, activeSlug);

  // console.log("META TITLE:", pageData?.meta_title);
  // console.log("META DESC:", pageData?.meta_desc);
  // console.log("META IMAGE:", pageData?.banner_image);
  useSyncUrlSlug("academics", pageData, activeSlug);

  const heroData = {
    title: {
      line1: pageData?.name,
      // highlight: "School",
    },
    subtitle: pageData?.banner_brief,
    icon: <IoSchoolSharp className="hathero fill-water" />,
    image: {
      src: pageData?.banner_image,
      alt: pageData?.name,
    },
  };

  const faqItems =
    data?.data?.faqs?.map((faq) => ({
      id: faq.id,
      question: faq.question,
      answer: faq.answer,
    })) || [];

  return (
    <div className="pb-5">
      {/* <Seo {...seoData.nursery_school} /> */}
      {/* <Seo
        title={pageData?.meta_title}
        description={pageData?.meta_desc}

        image={pageData?.banner_image || ""}
        url={window.location.href}
        type="website"
      /> */}

      <Seo
        title={pageData?.meta_title}
        description={pageData?.meta_desc}
        image={pageData?.banner_image || pageData?.image || ""}
        url={`${window.location.origin}${window.location.pathname}`}
        type="website"
      />

      <PageState loading={isLoading} error={error} onRetry={refetch}>
        <PageLayout
          heroData={heroData}
          menuItems={academicsMenuItems}
          sidebarTitle="Academics"
          leftSideTitle={pageData?.title}
          ctaClassName={"d-none"}
        >
          <div className="imgbxwhv schoolimgbx mb-3 mt-4 rounded-3 overflow-hidden">
            <img
              src={pageData?.image}
              className="w-100 h-100 object-fit-cover "
              alt={pageData?.alt}
            />
          </div>

          <div
            dangerouslySetInnerHTML={{
              __html: pageData?.descriptions,
            }}
          />
          <div className="mt-5">
            <h3
              className="mb-3"
              dangerouslySetInnerHTML={{ __html: pageData?.faqs_title }}
            ></h3>
            <Accordion items={faqItems} />
          </div>
        </PageLayout>
      </PageState>
    </div>
  );
};

export default NurserySchool;
