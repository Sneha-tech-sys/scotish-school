import React, { useEffect, useMemo, useRef, useState } from "react";
import PageLayout from "../../components/layout/PageLayout";
import Modal from "../../components/layout/Modal";
import VideoModal from "../../components/ui/VideoModal";
import Button from "../../components/ui/Button";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";
import { useCampusPage } from "../../hooks/useCampusPage";
import {
  MdOutlineArrowForwardIos,
  MdOutlineArrowBackIos,
} from "react-icons/md";
import { BsPlus } from "react-icons/bs";
import { IoSchoolSharp } from "react-icons/io5";
import { campusMenuItems } from "../../constants/routes";

import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const VideoGallery = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "video-gallery";
  const { data, isLoading, error, refetch } = useCampusPage(activeSlug);
  const pageData = getPageData(data, activeSlug);
  useSyncUrlSlug("campus", pageData, activeSlug);

  const videos = useMemo(() => {
    return (data?.data?.videoGalleryImages ?? [])
      .filter((item) => item.status === "1")
      .sort((a, b) => Number(a.order) - Number(b.order))
      .map((item) => ({
        id: item.id,
        title: item.name,
        category: item.category_name,
        thumbnail: item.image,
        videoType: item.youtube_link ? "youtube" : "mp4",
        videoUrl: item.youtube_link || item.video,
      }));
  }, [data]);

  const tabItems = useMemo(() => {
    const categories = [...new Set(videos.map((v) => v.category).filter(Boolean))];
    return [
      { label: "All Videos", value: "all" },
      ...categories.map((cat) => ({ label: cat, value: cat })),
    ];
  }, [videos]);

  // const titleParts = (pageData?.title || pageData?.name || "Video Gallery").split(
  //   " ",
  // );

  const heroData = {
    title: {
      line1: pageData?.name,
      // highlight: titleParts.slice(1).join(" ") || undefined,
    },
    subtitle: pageData?.banner_brief,
    icon: <IoSchoolSharp className="hathero fill-water" />,
    image: {
      src: pageData?.banner_image,
      alt: pageData?.banner_alt,
    },
  };

  const [activeTab, setActiveTab] = useState("all");
  const [selectedVideoId, setSelectedVideoId] = useState(null);
  const [visibleCount, setVisibleCount] = useState(4);
  const tabsHeaderRef = useRef(null);

  const activeIndex = useMemo(
    () => tabItems.findIndex((tab) => tab.value === activeTab),
    [activeTab, tabItems],
  );
  const lastIndex = tabItems.length - 1;

  const handleTabSelect = (tab, index) => {
    setActiveTab(tab.value);
    const tabEl = tabsHeaderRef.current?.children[index];
    tabEl?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  const filteredVideos = useMemo(() => {
    if (activeTab === "all") return videos;
    return videos.filter((video) => video.category === activeTab);
  }, [activeTab, videos]);

  useEffect(() => {
    setVisibleCount(4);
  }, [activeTab]);

  const displayVideos = filteredVideos.slice(0, visibleCount);

  const selectedVideo = useMemo(
    () => videos.find((video) => video.id === selectedVideoId),
    [selectedVideoId, videos],
  );

  const getVideoEmbedUrl = (url) => {
    if (!url) return null;
    const youtubeIdMatch = url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i,
    );
    if (youtubeIdMatch) {
      return `https://www.youtube.com/embed/${youtubeIdMatch[1]}?autoplay=1&rel=0`;
    }

    if (/^[A-Za-z0-9_-]{11}$/.test(url)) {
      return `https://www.youtube.com/embed/${url}?autoplay=1&rel=0`;
    }

    return null;
  };

  const handleNextTab = () => {
    if (activeIndex < lastIndex) {
      handleTabSelect(tabItems[activeIndex + 1], activeIndex + 1);
    }
  };

  const handlePrevTab = () => {
    if (activeIndex > 0) {
      handleTabSelect(tabItems[activeIndex - 1], activeIndex - 1);
    }
  };

  const handlePlay = (videoId) => {
    setSelectedVideoId(videoId);
  };

  const closeModal = () => {
    setSelectedVideoId(null);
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
          playbtnShow={"d-flex"}
        >
          <div className="video-gallery-section">
            {pageData?.descriptions && (
              <div
                className="mb-4"
                dangerouslySetInnerHTML={{ __html: pageData.descriptions }}
              />
            )}

            <div className="video-gallery-wrapper">
              {tabItems.length > 1 && (
                <div className="tabs-main-wrapper d-flex align-items-center justify-content-between">
                  <div ref={tabsHeaderRef} className="tabs-header d-flex">
                    {tabItems.map((tab, index) => (
                      <div key={tab.value}>
                        <button
                          type="button"
                          className={`nav-link rounded-3 text-gray ${activeTab === tab.value ? "active" : ""}`}
                          onClick={() => handleTabSelect(tab, index)}
                        >
                          {tab.label}
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="tabs-actions d-flex align-items-center gap-2">
                    {activeIndex > 0 && (
                      <button
                        type="button"
                        className="arrow-btn text-gray"
                        onClick={handlePrevTab}
                      >
                        <MdOutlineArrowBackIos />
                      </button>
                    )}
                    {activeIndex < lastIndex && (
                      <button
                        type="button"
                        className="arrow-btn text-gray"
                        onClick={handleNextTab}
                      >
                        <MdOutlineArrowForwardIos />
                      </button>
                    )}
                  </div>
                </div>
              )}

              <div className="row gy-4">
                {displayVideos.map((video) => (
                  <div key={video.id} className="col-md-6 col-xl-6">
                    <div className="video-card">
                      <VideoModal
                        thumbnail={video.thumbnail}
                        videoId={video.id}
                        onPlay={handlePlay}
                      />
                      <div className="card-body ">
                        <h4 className="d-flex justify-content-between fs-5">
                          {video.title}
                        </h4>
                        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                          <span className="tag">{video.category}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {visibleCount < filteredVideos.length && (
                <div className="text-center d-flex justify-content-center mt-5">
                  <Button
                    text="Load More Videos"
                    onClick={() =>
                      setVisibleCount((prev) =>
                        Math.min(prev + 4, filteredVideos.length),
                      )
                    }
                    className="themebtnOne align-items-center"
                    icon={<BsPlus />}
                  />
                </div>
              )}
            </div>
          </div>

          <Modal
            isOpen={!!selectedVideo}
            onClose={closeModal}
            title=""
            mainClass="video-modal-main"
          >
            {selectedVideo && (
              <div className="ratio ratio-16x9">
                {selectedVideo.videoType === "youtube" ? (
                  <iframe
                    width="100%"
                    height="100%"
                    src={getVideoEmbedUrl(selectedVideo.videoUrl)}
                    title={selectedVideo.title}
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                  />
                ) : (
                  <video controls autoPlay className="w-100 h-100">
                    <source src={selectedVideo.videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                )}
              </div>
            )}
          </Modal>
        </PageLayout>
      </PageState>
    </div>
  );
};

export default VideoGallery;
