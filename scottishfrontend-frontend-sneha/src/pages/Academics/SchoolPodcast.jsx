import { academicsMenuItems } from "../../constants/routes";
import PageLayout from "../../components/layout/PageLayout";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";
import { useAcademicsPage } from "../../hooks/useAcademics";

import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";
import { IoSchoolSharp } from "react-icons/io5";
const SchoolPodcast = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "school-podcast";
  const { data, isLoading, error, refetch } = useAcademicsPage(activeSlug);
  const pageData = getPageData(data, activeSlug);
  useSyncUrlSlug("academics", pageData, activeSlug);
  const videos = data?.data?.videos;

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
        >
          <div className="podcast mt-5">
            {videos?.map((id, index) => (
              <div key={id.id} className="mb-4 podvidbox">
                <iframe
                  className="absolute top-0 left-0 w-100 h-100"
                  src={`https://www.youtube.com/embed/${id.youtube_link}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            ))}
          </div>
        </PageLayout>
      </PageState>
    </div>
  );
};

export default SchoolPodcast;
