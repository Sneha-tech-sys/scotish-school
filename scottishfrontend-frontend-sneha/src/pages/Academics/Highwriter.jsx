import { academicsMenuItems } from "../../constants/routes";
import PageLayout from "../../components/layout/PageLayout";
import Seo from "../../components/ui/Seo";
import PageState from "../../components/ui/PageState";
import { useAcademicsPage } from "../../hooks/useAcademics";
import { IoSchoolSharp } from "react-icons/io5";
import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const Highwriter = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "school-highwriter";
  const { data, isLoading, error, refetch } = useAcademicsPage(activeSlug);
  const pageData = getPageData(data, activeSlug);
  useSyncUrlSlug("academics", pageData, activeSlug);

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
    <div className="pb-5">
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

      <PageState
        loading={isLoading}
        error={error}
        onRetry={refetch}
      >
        <PageLayout
          heroData={heroData}
          menuItems={academicsMenuItems}
          sidebarTitle="Academics"
          leftSideTitle={pageData?.title}
          ctaClassName="d-none"
        >
          <div
            className="mt-3"
            dangerouslySetInnerHTML={{
              __html: pageData?.descriptions,
            }}
          />
        </PageLayout>
      </PageState>
    </div>
  );
};

export default Highwriter;
