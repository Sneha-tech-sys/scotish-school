import React from "react";
import { IoSchoolSharp } from "react-icons/io5";
import EligibilityTable from "../../components/ui/EligibilityTable";
import { admissionMenuItems } from "../../constants/routes";
import PageLayout from "../../components/layout/PageLayout";
import { useAdmissionPage } from "../../hooks/useAdmissionPage";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";
import { useParams } from "react-router-dom";


import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const AdmissionProcess = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "admission-process";
  
  const { data, isLoading, error, refetch } = useAdmissionPage(activeSlug);
  const pageData = getPageData(data, activeSlug);
  useSyncUrlSlug("admission", pageData, activeSlug);

  const heroData = {
    title: {
      line1: pageData?.name,
      // highlight: "Admission",
    },
    subtitle: pageData?.banner_brief,
    icon: <IoSchoolSharp className="hathero fill-water" />,
    image: {
      src: pageData?.banner_image,
      alt: pageData?.banner_alt,
    },
  };

  
  const html = pageData?.descriptions || "";
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");
  const table = doc.querySelector("table")?.outerHTML || "";
  // Remove table from content
  doc.querySelector("table")?.remove();
  const descriptionWithoutTable = doc.body.innerHTML;


  return (
    <>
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
          menuItems={admissionMenuItems}
          sidebarTitle="Admission"
          leftSideTitle={pageData?.title}
          leftClassName={"fs-2"}
          leftIconClassName={"fs-2"}
        >
          <div className="col-lg-9">
            {/* <p className="mt-3 mb-4">
                  Admission to Scottish High School, Dwarka Expressway will be
                  opening soon. Families seeking Nursery admissions in Gurgaon
                  or higher grades can follow the simple steps below to complete
                  the process smoothly.
                </p>
                <h3 className="fs-5">
                  School Admission with a Trusted Online Form Process
                </h3> */}
            <div className="admission-process-steps">
              <div
                className="admission-process-step "
                dangerouslySetInnerHTML={{ __html: descriptionWithoutTable }}
              />
              {/* {table && (
                <div
                  className="eligibility-table"
                  dangerouslySetInnerHTML={{ __html: table }}
                />
              )} */}
              <EligibilityTable description={pageData?.descriptions} />
              {/* {processSteps.map(
                    ({ step, title, description, requirements }) => (
                      <div key={step} className="admission-process-step mb-4">
                        <div className="d-inline-flex align-items-center justify-content-center mb-2">
                          <span className="fs-6 pe-2 fw-bold">
                            Step {step}:
                          </span>
                          <h3 className="fs-6 mb-0 fw-bold">{title}</h3>
                        </div>
                        {description.text && (
                          <p className="text-gray">{description.text}</p>
                        )}
                        {description.list && (
                          <ol className="mb-2 ps-3">
                            {description.list.map((item, index) => (
                              <li key={index} className="font-2 text-gray">
                                {item}
                              </li>
                            ))}
                          </ol>
                        )}

                        {requirements?.list && (
                          <div>
                            <h3 className="fs-6 fw-bold">
                              {requirements.title}
                            </h3>
                            {requirements.list.map((req, i) => (
                              <p key={i} className="text-gray">
                                {req}
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                    ),
                  )} */}
            </div>
            {/* <div className="mid_termadmission">
                  <h3 className="fs-6 mb-0 fw-bold mb-2">
                    {midTermData.title}
                  </h3>
                  <p>{midTermData.description}</p>
                  <div className="d-flex flex-column mb-2">
                    <a
                      href={`mailto:${midTermData.email}`}
                      className="primary-color text-decoration-underline"
                    >
                      {midTermData.email}
                    </a>
                    <a
                      href="tel:9211336400"
                      className="primary-color text-decoration-underline"
                    >
                      {midTermData.phone}
                    </a>
                  </div>
                  <p>
                    {midTermData.registrationText}{" "}
                    <a
                      href={midTermData.registrationLink}
                      className="clicklink"
                    >
                      Click Here
                    </a>
                  </p>
                </div>
                <div>
                  <h2 className="fs-5 fw-bold mb-2">Eligibility Criteria</h2>
                  <h3 className="fs-5 fw-bold mb-3">
                    Age Eligibility Criteria 2026–27
                  </h3>
                  <p className="text-gray mb-4">
                    Age will be considered as on 31st March 2026.
                  </p>
                  <EligibilityTable />
                </div> */}
          </div>
        </PageLayout>
      </PageState>
    </>
  );
};

export default AdmissionProcess;
