import React, { useState, useMemo } from "react";
import { Modal } from "react-bootstrap";
import { FiDownload, FiBookOpen, FiEye } from "react-icons/fi";
import PageLayout from "../components/layout/PageLayout";
import { IoSchoolSharp } from "react-icons/io5";
import { admissionMenuItems } from "../constants/routes";
import { usePolicies } from "../hooks/usePolicies";
import PageState from "../components/ui/PageState";
import Seo from "../components/ui/Seo";
import { useSyncUrlSlug } from "../utils/getPageData";

const Policy = () => {
  const { data, error, isLoading, refetch } = usePolicies();
  const pageData = data?.data?.pageData || data?.pageData;
  const rawPolicies = data?.data?.policies || data?.policies || [];

  useSyncUrlSlug("", pageData, "our-policies");

  const [activePdfModal, setActivePdfModal] = useState(null);

  const policiesList = useMemo(() => {
    if (Array.isArray(rawPolicies) && rawPolicies.length > 0) {
      return rawPolicies.map((item, idx) => ({
        id: item.id || `api-pol-${idx}`,
        title: item.name || item.title || item.alt || `Policy ${idx + 1}`,
        description: item.description || item.short_desc || item.brief || "",
        coverImage: item.cover_image || item.image || item.coverImage || "",
        pdfUrl: item.pdf || item.pdf_url || item.file_path || item.pdfUrl || "",
        alt: item.alt || item.name || item.title || "Policy",
      }));
    }

    return [];
  }, [rawPolicies]);

  const Hero = {
    title: {
      line1: pageData?.banner_heading,
    },
    subtitle: pageData?.banner_brief,
    icon: <IoSchoolSharp className="hathero fill-water" />,
    image: {
      src: pageData?.banner_image,
      alt: pageData?.banner_alt,
    },
    button: {
      text: "Apply Now",
      link: pageData?.banner_btnlink ?? pageData?.banner_btn_link ?? "",
      class: "themebtnOne fade-up border-0",
    },
  };

  return (
    <div className="littleSecretsContainer newsletter-page pb-5">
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
          heroData={Hero}
          menuItems={admissionMenuItems}
          sidebarTitle="Admission"
          leftSideTitle={pageData?.title || pageData?.page_title || pageData?.name}
          leftClassName={"fs-2"}
          leftIconClassName={"fs-2 d-none"}
          ctaClassName={"d-none"}
        >
          <div className="content mt-3 mb-4">
            {/* <p className="font-2">
              Explore our comprehensive policies and guidelines to learn more about our standards, safety protocols, and codes of conduct.
            </p> */}
          </div>

          {/* Policy Grid */}
          {policiesList.length > 0 && (
            <div className="row g-4 mb-5">
              {policiesList.map((item) => (
                <div className="col-md-6" key={item.id}>
                  <div className="newsletter-card policy-card">
                    <div className="card-cover">
                      {item.coverImage && (
                        <img src={item.coverImage} alt={item.alt || item.title} />
                      )}
                    </div>
                    <div className="card-body">
                      <h4 className="card-title" dangerouslySetInnerHTML={{ __html: item.title }} />
                      {item.description && (
                        <p className="card-desc" dangerouslySetInnerHTML={{ __html: item.description }} />
                      )}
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
            />
          </Modal.Body>
          <Modal.Footer className="bg-light d-flex justify-content-end">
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

export default Policy;
