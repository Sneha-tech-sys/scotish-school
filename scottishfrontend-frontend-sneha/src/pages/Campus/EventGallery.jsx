import React, { useState } from "react";
import Hero from "../../components/ui/Hero";
import { IoSchoolSharp } from "react-icons/io5";
import vidgbanner from "../../assets/images/gallerybanner.webp";
import Sidebar from "../../components/ui/Sidebar";
import SectionTitle from "../../components/ui/SectionTitle";
import { campusMenuItems } from "../../constants/routes";
import PageLayout from "../../components/layout/PageLayout";
import Seo from "../../components/ui/Seo";
import PageState from "../../components/ui/PageState";
import { useCampusPage } from "../../hooks/useCampusPage";
import sectionImg from "../../assets/images/faculty.webp";
import { BsArrowRight } from "react-icons/bs";
import Button from "../../components/ui/Button";
import { IoArrowBackSharp, IoArrowForwardSharp } from "react-icons/io5";
import Modal from "../../components/layout/Modal";
import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const EventGallery = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "event-gallery";
  const { data, isLoading, error, refetch } = useCampusPage(activeSlug);
  const pageData = getPageData(data, activeSlug);
  useSyncUrlSlug("campus", pageData, activeSlug);
  const eventImages = data?.data?.eventsGalleryImages || [];

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const galleryImages = selectedEvent
    ? [selectedEvent.image, ...(selectedEvent.multiple_images || [])]
    : [];

  const heroData = {
    title: {
      line1: pageData?.name,
    },
    subtitle: pageData?.banner_brief,
    image: {
      src: pageData?.banner_image,
      alt: pageData?.banner_alt,
    },
  };

  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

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
        >
          <div
            dangerouslySetInnerHTML={{
              __html: pageData?.descriptions,
            }}
          />

          <div className="row gy-4 mt-4">
            {eventImages.map((item, index) => (
              <div className="col-md-6" key={item.id}>
                <div className="gImageBx">
                  <div className="gimg">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="w-100 h-100 object-fit-cover cursor-pointer"
                      onClick={() => {
                        setSelectedEvent(item);
                        setCurrentImageIndex(0);
                        setGalleryOpen(true);
                      }}
                    />
                  </div>

                  <div className="content p-3">
                    <h4 className="fs-5" dangerouslySetInnerHTML={{ __html: item.name }} />

                    <p className="mb-2" dangerouslySetInnerHTML={{ __html: item?.sort_brief }} />

                    <div className="tag mb-2">{item.tags || ""}</div>

                    <div className="mt-3 w-100">
                      <Button
                        text="View More"
                        iconright={<BsArrowRight />}
                        className="themebtnOne w-100"
                        onClick={() => {
                          setSelectedEvent(item);
                          setCurrentImageIndex(0);
                          setGalleryOpen(true);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </PageLayout>
      </PageState>
      <Modal
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        title=""
        mainClass="galleryModalMain CampusGImgModal"
      >
        {selectedEvent && (
          <div className="galleryModal">
            <div className="galleryMainImg position-relative">
              <img
                src={galleryImages[currentImageIndex]}
                alt={selectedEvent.alt}
                className="w-100 rounded-4 object-fit-cover"
              />

              {galleryImages.length > 1 && (
                <>
                  <button
                    className="galleryNavBtn prevBtn text-white fs-4"
                    onClick={() =>
                      setCurrentImageIndex(
                        currentImageIndex === 0
                          ? galleryImages.length - 1
                          : currentImageIndex - 1,
                      )
                    }
                  >
                    <IoArrowBackSharp />
                  </button>

                  <button
                    className="galleryNavBtn nextBtn text-white fs-4"
                    onClick={() =>
                      setCurrentImageIndex(
                        currentImageIndex === galleryImages.length - 1
                          ? 0
                          : currentImageIndex + 1,
                      )
                    }
                  >
                    <IoArrowForwardSharp />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default EventGallery;
