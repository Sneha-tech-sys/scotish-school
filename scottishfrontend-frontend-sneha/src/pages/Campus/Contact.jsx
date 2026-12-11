import React, { useMemo } from "react";
import { IoSchoolSharp } from "react-icons/io5";
import { campusMenuItems } from "../../constants/routes";
import PageLayout from "../../components/layout/PageLayout";
import { useCampusPage } from "../../hooks/useCampusPage";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";

const formatWebsiteLabel = (url) => {
  if (!url) return "";
  return url.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
};

import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const ContactUs = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "contact";
  const { data, isLoading, error, refetch } = useCampusPage(activeSlug);
  const pageData = getPageData(data, activeSlug);
  useSyncUrlSlug("campus", pageData, activeSlug);

  // const titleParts = (pageData?.title || pageData?.name || "Contact Us").split(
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

  const emails = useMemo(
    () =>
      pageData?.emails
        ?.split(",")
        .map((email) => email.trim())
        .filter(Boolean) ?? [],
    [pageData?.emails],
  );

  const phones = useMemo(
    () =>
      pageData?.phones
        ?.split(",")
        .map((phone) => phone.trim())
        .filter(Boolean) ?? [],
    [pageData?.phones],
  );

  const mapSrc = pageData?.map_link?.match(/src=["']([^"']+)["']/)?.[1];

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
          {pageData?.descriptions && (
            <div dangerouslySetInnerHTML={{ __html: pageData.descriptions }} />
          )}

          <ul className="contactLinklist d-flex gap-4 font-2 text-gray font-14 list-unstyled">
            {pageData?.location && (
              <li>
                <h4 className="fs-6 text-black">Location:</h4>
                <p>{pageData.location}</p>
              </li>
            )}

            {pageData?.website && (
              <li>
                <h4 className="fs-6 text-black">Website:</h4>
                <p>
                  <a
                    href={pageData.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-decoration-none text-gray"
                  >
                    {formatWebsiteLabel(pageData.website)}
                  </a>
                </p>
              </li>
            )}

            {emails.length > 0 && (
              <li>
                <h4 className="fs-6 text-black">Email:</h4>
                <p>{emails.join(" | ")}</p>
              </li>
            )}

            {phones.length > 0 && (
              <li>
                <h4 className="fs-6 text-black">Phone No:</h4>
                <p>
                  {phones.map((phone, index) => (
                    <React.Fragment key={phone}>
                      {index > 0 && "/"}
                      <a
                        href={`tel:+91${phone}`}
                        className="text-decoration-none text-gray"
                      >
                        {phone}
                      </a>
                    </React.Fragment>
                  ))}
                </p>
              </li>
            )}
          </ul>

          {mapSrc && (
            <div className="map-wrapper rounded-3">
              <iframe
                src={mapSrc}
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title={pageData?.name || "Contact map"}
              />
            </div>
          )}
        </PageLayout>
      </PageState>
    </div>
  );
};

export default ContactUs;
