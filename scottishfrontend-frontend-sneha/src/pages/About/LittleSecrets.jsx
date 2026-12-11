import React from "react";
import PageLayout from "../../components/layout/PageLayout";
import { IoSchoolSharp } from "react-icons/io5";
import { aboutMenuItems } from "../../constants/routes";
// import sectionImg from "../../assets/images/Little-Secrets.webp"
import VideoPlayer from "../../components/ui/VideoPlayer";
import { useAboutPage } from "../../hooks/useAboutPage";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";

import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const CoreValue = () => {
  const { data, isLoading, error, refetch } = useAboutPage("little-secrets");
  const pageData = getPageData(data, "little-secrets");
  useSyncUrlSlug("about", pageData);

  const Hero = {
    image: {
      src: pageData?.banner_image,
      alt: pageData?.banner_alt,
    },
    title: {
      line1: pageData?.name,
      // highlight: "Values",
    },
    subtitle: pageData?.banner_brief,
    icon: <IoSchoolSharp className="hathero fill-water" />,
    button: {
      text: "Apply Now",
      link: pageData?.banner_btnlink ?? "",
      class: "themebtnOne fade-up border-0",
    },
  };

  const getYouTubeVideoId = (url) => {
    if (!url) return "";
    const regExp =
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/;
    const match = url.match(regExp);
    if (match) return match[1];
    if (/^[A-Za-z0-9_-]{11}$/.test(url)) return url;
    return "";
  };

  const videoId = getYouTubeVideoId(pageData?.story_video_link);

  const handlePlay = (videoId) => {
    setActiveVideo(videoId);

    const modalEl = document.getElementById("videoModal");
    const modal = new Modal(modalEl);
    modal.show();
  };

  const handleClose = () => {
    setActiveVideo("");
  };

  return (
    <div className="littleSecretsContainer">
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
          menuItems={aboutMenuItems}
          sidebarTitle="About Us"
          leftSideTitle={pageData?.title}
          leftClassName={"fs-2"}
          leftIconClassName={"fs-2"}
        >
          <div className="content mt-3">
            {/* <h4 className="fs-5 fw-bold">An Overview</h4> */}
            <div className="littleSecretsImg mb-3">
              <img
                src={pageData?.image}
                className="w-100 h-100 object-fit-cover"
                alt={pageData?.alt}
              />
            </div>
            <div
              dangerouslySetInnerHTML={{
                __html: pageData?.descriptions,
              }}
            />
          </div>
          <div className="gallerySlider">
            <h4 className="fs-2 fw-bold mb-3">
              <IoSchoolSharp className="primary-color" /> Watch Our Story
            </h4>
            <VideoPlayer videoId={videoId} />
          </div>
        </PageLayout>
      </PageState>
    </div>
  );
};

export default CoreValue;
