import React, { useState, useMemo } from "react";
import { useParams } from "react-router-dom";
import { Modal } from "react-bootstrap";
import {
  FiDownload,
  FiBookOpen,
  FiCalendar,
  FiEye
} from "react-icons/fi";

import { academicsMenuItems } from "../../constants/routes";
import PageLayout from "../../components/layout/PageLayout";
import { useAcademicsPage } from "../../hooks/useAcademics";
import Seo from "../../components/ui/Seo";
import PageState from "../../components/ui/PageState";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";
import { IoSchoolSharp } from "react-icons/io5";
const formatDate = (dateStr) => {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  } catch (e) {
    return dateStr;
  }
};

const SchoolNewsletter = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "school-newsletter";
  const { data, isLoading, error, refetch } = useAcademicsPage(activeSlug);
  const pageData = getPageData(data, activeSlug);
  useSyncUrlSlug("academics", pageData, activeSlug);

  // State management
  const [activePdfModal, setActivePdfModal] = useState(null);

  // Extract backend API newsletterList items
  const newslettersList = useMemo(() => {
    const apiItems =
      data?.data?.newsletterList ||
      data?.data?.newsletters ||
      pageData?.newsletterList ||
      pageData?.newsletters ||
      data?.newsletterList ||
      [];

    if (Array.isArray(apiItems) && apiItems.length > 0) {
      return apiItems.map((item, idx) => ({
        id: item.id || `api-nl-${idx}`,
        title: item.name || item.title || item.alt || `Newsletter ${idx + 1}`,
        date: item.date || item.date_added || item.created_at || "",
        coverImage: item.cover_image || item.image || item.coverImage || "",
        pdfUrl: item.pdf || item.pdf_url || item.file_path || item.pdfUrl || "",
        alt: item.alt || item.name || item.title || "Newsletter"
      }));
    }
    return [];
  }, [data, pageData]);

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
    <div className="newsletter-page">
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
          {/* HTML Descriptions from API */}
          {pageData?.descriptions && (
            <div dangerouslySetInnerHTML={{ __html: pageData?.descriptions }} />
          )}

          {/* HTML Notes from API */}
          {pageData?.notes && (
            <div
              dangerouslySetInnerHTML={{ __html: pageData?.notes }}
              className="important-note p-3 rounded-2 font-2 mt-4 mb-5"
            />
          )}

          {/* Newsletter Grid - Only rendered if API returns newsletters */}
          {newslettersList.length > 0 && (
            <div className="row g-4 mb-5">
              {newslettersList.map((item) => (
                <div className="col-md-6" key={item.id}>
                  <div className="newsletter-card">
                    <div className="card-cover">
                      {item.coverImage && (
                        <img src={item.coverImage} alt={item.alt || item.title} />
                      )}
                      {item.date && (
                        <div className="meta-overlay">
                          <span><FiCalendar className="me-1" /> {formatDate(item.date)}</span>
                        </div>
                      )}
                    </div>
                    <div className="card-body">
                      <h4 className="card-title" dangerouslySetInnerHTML={{ __html: item.title }} />
                      <div className="action-buttons mt-3">
                        <button
                          className="btn-read"
                          onClick={() => setActivePdfModal(item)}
                        >
                          <FiEye /> Read More
                        </button>
                        {item.pdfUrl && (
                          <a
                            href={item.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-download"
                            title="Download PDF"
                          >
                            <FiDownload />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </PageLayout>
      </PageState>

      {/* Interactive PDF Reader Modal */}
      {activePdfModal && (
        <Modal
          show={!!activePdfModal}
          onHide={() => setActivePdfModal(null)}
          size="xl"
          centered
          className="modal-reader"
        >
          <Modal.Header closeButton>
            <Modal.Title className="font-1 fs-5 d-flex align-items-center gap-2">
              <FiBookOpen className="text-warning" /> {activePdfModal.title}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body className="p-0">
            <iframe
              src={activePdfModal.pdfUrl}
              title={activePdfModal.title}
              className="reader-frame w-100"
              style={{ width: "100%", height: "75vh", border: "none" }}
            />
          </Modal.Body>
          <Modal.Footer className="bg-light d-flex justify-content-between">
            <span className="text-muted font-2 fs-7">
              Published: {formatDate(activePdfModal.date)}
            </span>
            <div className="d-flex gap-2">
              {activePdfModal.pdfUrl && (
                <a
                  href={activePdfModal.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark btn-sm font-2 d-inline-flex align-items-center gap-1"
                >
                  <FiDownload /> Download Original PDF
                </a>
              )}
              <button
                className="btn-outline-secondary btn btn-sm font-2"
                onClick={() => setActivePdfModal(null)}
              >
                Close Reader
              </button>
            </div>
          </Modal.Footer>
        </Modal>
      )}
    </div>
  );
};

export default SchoolNewsletter;
