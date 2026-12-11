import { useState } from "react";
import Modal from "../../components/layout/Modal";
import { IoSchoolSharp } from "react-icons/io5";
import { FiMaximize2 } from "react-icons/fi";
import { RiDoubleQuotesL, RiDoubleQuotesR } from "react-icons/ri";
import Button from "../../components/ui/Button";
import PageLayout from "../../components/layout/PageLayout";
import { aboutMenuItems } from "../../constants/routes";
import { useAboutPage } from "../../hooks/useAboutPage";
import Seo from "../../components/ui/Seo";

import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const CoreManagement = ({ slug: propSlug }) => {
  const [selectedProfile, setSelectedProfile] = useState(null);

  const handleViewProfile = (profile) => {
    setSelectedProfile(profile);
  };

  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "core-management";

  const { data, isLoading, error, refetch } = useAboutPage(activeSlug);
  const rawPageData = getPageData(data, activeSlug);
  useSyncUrlSlug("about", rawPageData, activeSlug);

  const pageData = data?.data?.management || rawPageData?.management || (Array.isArray(rawPageData) ? rawPageData : []);
  const heroSec = data?.data?.heroInfo || rawPageData?.heroInfo || rawPageData;

  const coreHero = {
    image: {
      src: heroSec?.banner_image,
      alt: heroSec?.banner_alt,
    },
    title: {
      line1: heroSec?.name,
      // highlight: "Highlight",
    },
    subtitle: heroSec?.banner_brief,
    icon: <IoSchoolSharp className="hathero fill-water" />,
    button: {
      text: "Apply Now",
      link: heroSec?.banner_btnlink ?? "",
      class: "themebtnOne fade-up border-0",
    },
  };

  const managementData =
    pageData
      ?.slice()
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .map((item) => ({
      name: item.person_name,
      role: item.person_destination,
      quote: item.person_tagline,
      image: item.person_image,

      description: [
        item.person_message,
      ],

      biodata: [
        item.person_academic && {
          heading: "Academic Credentials",
          detail: item.person_academic,
        },

        item.person_leadership && {
          heading: "Leadership Philosophy",
          detail: item.person_leadership,
        },

        item.person_expertise && {
          heading: "Mental Health Expertise",
          detail: item.person_expertise,
        },

        item.person_education && {
          heading: "Education",
          detail: item.person_education,
        },

        item.person_honours && {
          heading: "National & International Honours",
          detail: item.person_honours,
        },

        item.person_keynotes && {
          heading: "Global Keynotes & Thought Leadership",
          detail: item.person_keynotes,
        },

        item.person_author && {
          heading: "Author & Polymath",
          detail: `<p>${item.person_author}</p>`,
        },
      ].filter(Boolean),
    })) || [];


  return (
    <div className="core-management-container">
      <Seo
        title={pageData?.meta_title}
        description={pageData?.meta_desc}

        image={pageData?.banner_image || ""}
        url={window.location.href}
        type="website"
      />
      <PageLayout
        heroData={coreHero}
        menuItems={aboutMenuItems}
        sidebarTitle="About Us"
        leftIconClassName={"d-none"}
      >
        {managementData.map((item, index) => (
          <div className="management-card mb-4" key={index}>
            <div className="row g-0 align-items-start">
              <div className="col-md-5">
                <div className="management-image overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="img-fluid w-100 h-100 object-fit-cover"
                  />
                </div>
              </div>

              <div className="col-md-7">
                <div className="management-content d-flex flex-column justify-content-start align-items-start px-0 px-md-4 py-4 py-md-0">
                  <h2 className="fs-4 fw-bold" dangerouslySetInnerHTML={{ __html: item.name }} />

                  <span className="designation d-flex align-items-center mb-3">
                    <p className="mb-0">{item.role}</p>
                  </span>

                  <div className="d-flex">
                    <p className="quote text-black fst-italic fw-medium">
                      <RiDoubleQuotesL className="quote q-one fs-5" />
                      {item.quote}
                      <RiDoubleQuotesR className="quote q-two mt-1 fs-5" />
                    </p>
                  </div>

                  <div className="description ">
                    {Array.isArray(item.description) ? (
                      item.description.map((desc, idx) => (
                        <div
                          key={idx}
                          className="text-black"
                          dangerouslySetInnerHTML={{ __html: desc }}
                        />
                      ))
                    ) : (
                      <div
                        className="text-black"
                        dangerouslySetInnerHTML={{ __html: item.description }}
                      />
                    )}
                  </div>

                  <Button
                    text="View Full Profile"
                    icon={<FiMaximize2 />}
                    className="align-items-center themebtnOne"
                    onClick={() => handleViewProfile(item)}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </PageLayout>

      {/* Profile Modal */}
      <Modal
        isOpen={!!selectedProfile}
        onClose={() => setSelectedProfile(null)}
        title={""}
        mainClass="profile-modal"
      >
        {selectedProfile && (
          <div className="profile-modal-content d-flex flex-column justify-content-center align-items-center">
            <div className="pimagecont">
              <img
                src={selectedProfile.image}
                alt={selectedProfile.name}
                className="img-fluid mb-3"
                style={{
                  maxHeight: "300px",
                  objectFit: "cover",
                  width: "100%",
                }}
              />
            </div>
            <h3 className="fw-bold text-black mb-2" dangerouslySetInnerHTML={{ __html: selectedProfile.name }} />
            <span className="designation d-flex align-items-center mb-3">
              <p className="mb-0">{selectedProfile.role}</p>
            </span>
            <p className="quote text-black fst-italic fw-medium">
              <RiDoubleQuotesL className="quote q-one fs-5" />
              {selectedProfile.quote}
              <RiDoubleQuotesR className="quote q-two mt-1 fs-5" />
            </p>
            <div className="description">
              {Array.isArray(selectedProfile.biodata) ? (
                selectedProfile.biodata.map((item, idx) => (
                  <div key={idx} className="bdata mb-3 p-3 rounded-3">
                    <h6 className="fw-bold mb-2 text-black d-flex align-items-center gap-2">
                      <span className="hicbox">
                        <IoSchoolSharp className="heading-icon fs-5" />
                      </span>
                      {item.heading}
                    </h6>
                    {item.subtitle && (
                      <p className="text-black" dangerouslySetInnerHTML={{ __html: item.subtitle }} />
                    )}
                    {item.highlighttext && (
                      <ul className="list-unstyled d-flex flex-wrap gap-2">
                        {item.highlighttext.map((ht, i) => (
                          <li
                            key={i}
                            className="highlight-text mb-2 text-black px-2 py-1 rounded"
                          >
                            {ht}
                          </li>
                        ))}
                      </ul>
                    )}
                    {Array.isArray(item.detail) ? (
                      item.detail.map((para, i) => (
                        <div
                          key={i}
                          className="text-black"
                          dangerouslySetInnerHTML={{ __html: para }}
                        />
                      ))
                    ) : (
                      <div
                        className="text-black"
                        dangerouslySetInnerHTML={{ __html: item.detail }}
                      />
                    )}

                    {item.list_data && (
                      <ul className="profiledlist">
                        {item.list_data.map((li, i) => (
                          <li key={i} className="mb-2 text-black">
                            {li}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))
              ) : selectedProfile.biodata ? (
                <p className="text-black">{selectedProfile.biodata}</p>
              ) : Array.isArray(selectedProfile.description) ? (
                selectedProfile.description.map((desc, idx) => (
                  <p key={idx} className="mb-2">
                    {desc}
                  </p>
                ))
              ) : (
                <p dangerouslySetInnerHTML={{ __html: selectedProfile.description }} />
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CoreManagement;
