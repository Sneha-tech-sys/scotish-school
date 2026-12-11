import PageLayout from "../../components/layout/PageLayout";
import { IoSchoolSharp } from "react-icons/io5";
import Slider from "../../components/ui/Slider";
import { useAboutPage } from "../../hooks/useAboutPage";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";
import { aboutMenuItems } from "../../constants/routes";
import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const gallerybreakpoints = {
  320: { slidesPerView: 1 },
  576: { slidesPerView: 1 },
  768: { slidesPerView: 2 },
  1024: { slidesPerView: 2 },
};

const SchoolOverview = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "school-overview";
  const { data, isLoading, error, refetch } = useAboutPage(activeSlug);
  const pageData = getPageData(data, activeSlug);
  useSyncUrlSlug("about", pageData, activeSlug);

  const OverviewHero = {
    image: {
      src: pageData?.banner_image,
      alt: pageData?.banner_alt,
    },
    title: {
      line1: pageData?.title,
      highlight: "",
    },
    subtitle: pageData?.banner_brief,
    icon: <IoSchoolSharp className="hathero fill-water" />,
    button: {
      text: "Apply Now",
      link: pageData?.banner_btnlink,
      class: "themebtnOne fade-up border-0",
    },
  };

  const galleryItems =
    pageData?.gallery_images?.map((img) => ({
      img,
      alt: pageData?.gallery_title,
    })) || [];

  const menuItems = [
    { label: "School Overview", path: "/about/school-overview" },
    { label: "Core Value", path: "/about/core-value" },
    { label: "Little Secrets", path: "/about/little-secrets" },
    { label: "Motto", path: "/about/motto" },
    { label: "Core Management Teams", path: "/about/core-management" },
    { label: "Differences", path: "/about/differences" },
    { label: "Career", path: "/about/career" },
  ];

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
          heroData={OverviewHero}
          menuItems={menuItems}
          sidebarTitle="About Us"
          leftSideTitle={pageData?.name}
          leftClassName={"fs-2"}
          leftIconClassName={"fs-2"}
        >
          {/* <h4 className="fs-5 fw-bold">{pageData?.title}</h4> */}

          <div
            className="content mt-3"
            dangerouslySetInnerHTML={{
              __html: pageData?.descriptions,
            }}
          />

          <div className="gallerySlider">
            <h4 className="fs-2 fw-bold">
              <IoSchoolSharp className="primary-color" />{" "}
              {pageData?.gallery_title}
            </h4>

            <Slider
              items={galleryItems}
              slideClassName={"galleryCard"}
              customBreakpoints={gallerybreakpoints}
            />
          </div>
          {/* <div className="videoSec">
          <h4 className="fs-2 fw-bold">
            <IoSchoolSharp className="primary-color" /> Video
          </h4>
          
        </div> */}
        </PageLayout>
      </PageState>
    </div>
  );
};

export default SchoolOverview;
