import React, { useState } from "react";
import { IoSchoolSharp, IoArrowBackSharp, IoArrowForwardSharp } from "react-icons/io5";
import { campusMenuItems } from "../../constants/routes";
import PageLayout from "../../components/layout/PageLayout";
import Modal from "../../components/layout/Modal";
import { useCampusPage } from "../../hooks/useCampusPage";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";

import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const SchoolInfrastructure = ({ slug: propSlug }) => {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "school-infrastructure";
  const { data, isLoading, error, refetch } = useCampusPage(activeSlug);
  const pageData = getPageData(data, activeSlug);
  useSyncUrlSlug("campus", pageData, activeSlug);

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

  const galleryNames = pageData?.gallery_names?.split(",") || [];
  const galleryImages =
    pageData?.gallery_images?.map((image, index) => ({
      image,
      title: galleryNames[index]?.trim() || "",
    })) || [];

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
          <div dangerouslySetInnerHTML={{ __html: pageData?.descriptions }} />

          {galleryImages.length > 0 && (
            <div className="campusGallery content">
              <h4 className="fs-2 fw-bold mb-3">
                <IoSchoolSharp className="primary-color me-2" />
                {pageData?.gallery_title}
              </h4>
              <div className="row gy-4 mt-4">
                {galleryImages.map((item, index) => (
                  <div className="col-md-3" key={index}>
                    <div className="gImageBx">
                      <div className="gimg">
                        <img
                          src={item.image}
                          className="w-100 h-100 object-fit-cover cursor-pointer"
                          alt={item.title || pageData?.banner_alt}
                          onClick={() => {
                            setActiveIndex(index);
                            setGalleryOpen(true);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </PageLayout>
      </PageState>

      {galleryImages.length > 0 && (
        <Modal
          isOpen={galleryOpen}
          onClose={() => setGalleryOpen(false)}
          title=""
          mainClass="galleryModalMain CampusGImgModal"
        >
          <div className="galleryModal">
            <div className="galleryMainImg position-relative">
              <img
                src={galleryImages[activeIndex]?.image}
                className="w-100 h-100 rounded-4 object-fit-cover"
                alt={galleryImages[activeIndex]?.title || pageData?.banner_alt}
              />
              <button
                className="galleryNavBtn prevBtn text-white fs-4"
                onClick={() =>
                  setActiveIndex(
                    activeIndex === 0 ? galleryImages.length - 1 : activeIndex - 1,
                  )
                }
              >
                <IoArrowBackSharp />
              </button>
              <button
                className="galleryNavBtn nextBtn text-white fs-4"
                onClick={() =>
                  setActiveIndex(
                    activeIndex === galleryImages.length - 1 ? 0 : activeIndex + 1,
                  )
                }
              >
                <IoArrowForwardSharp />
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default SchoolInfrastructure;
