import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { GoDownload } from "react-icons/go";
import { ROUTES } from "../../constants/routes";
import { useSettings } from "../../hooks/useSettings";
import { getDynamicSlug } from "../../utils/getPageData";

const Footer = ({ isHome }) => {
  const { data, error, isLoading } = useSettings();
  const settings = data?.data?.settings;

  const getPath = (category, defaultSlug) => {
    const slug = getDynamicSlug(settings, defaultSlug);
    switch (category) {
      case "about":
        return ROUTES.ABOUT(slug);
      case "admission":
        return ROUTES.ADMISSION(slug);
      case "academics":
        return ROUTES.ACADEMICS(slug);
      case "student-life":
        return ROUTES.STUDENT_LIFE(slug);
      case "campus":
        return ROUTES.CAMPUS(slug);
      default:
        return `/${category}/${slug}`;
    }
  };

  return (
    <footer
      className={`main-footer bg-black ${isHome ? "home-footer" : "inner-footer"}`}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-6 ">
            <div className="footer-logo-section">
              <Link to="/">
                {" "}
                <img
                  src={settings?.footer_logo}
                  alt="Scottish High School Logo"
                />
              </Link>
              <div
                className="my-5 pe-0 pe-md-4"
                dangerouslySetInnerHTML={{
                  __html: settings?.footer_descriptions,
                }}
              />
            </div>
          </div>

          <div className="col-lg-8 col-md-6">
            <div className="row justify-content-between text-nowrap">
              {/* About Us */}
              <div className="col-sm-6 col-lg-2 mb-4 mb-lg-0">
                <h5 className="footer-title">About Us</h5>
                <ul className="footer-links">
                  <li>
                    <Link
                      className="footer-link"
                      to={getPath("about", "school-overview")}
                    >
                      School Overview
                    </Link>
                  </li>
                  <li>
                    <Link className="footer-link" to={getPath("about", "motto")}>
                      Motto
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="footer-link"
                      to={getPath("about", "core-management")}
                    >
                      Core Management
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="footer-link"
                      to={getPath("campus", "video-gallery")}
                    >
                      Video Gallery
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="footer-link"
                      to={getPath("campus", "event-gallery")}
                    >
                      Event Gallery
                    </Link>
                  </li>
                  <li>
                    <Link className="footer-link" to={ROUTES.BLOG_LIST}>
                      Blog
                    </Link>
                  </li>
                  {/* <li>
                    <Link className="footer-link" to={ROUTES.NEWS}>
                      News
                    </Link>
                  </li> */}
                </ul>
              </div>

              {/* Admissions */}
              <div className="col-sm-6 col-lg-2 mb-4 mb-lg-0">
                <h5 className="footer-title">Admissions</h5>
                <ul className="footer-links">
                  <li>
                    <Link className="footer-link" to={getPath("admission", "admission-process")}>
                      Process Of Admission
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="footer-link"
                      to={getPath("admission", "eligibility-criteria")}
                    >
                      Eligibility Criteria
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Academics */}
              <div className="col-sm-6 col-lg-2 mb-4 mb-lg-0">
                <h5 className="footer-title">Academics</h5>
                <ul className="footer-links">
                  <li>
                    <Link
                      className="footer-link"
                      to={getPath("academics", "curriculum")}
                    >
                      Curriculum
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Student Life */}
              <div className="col-sm-6 col-lg-2 mb-4 mb-lg-0">
                <h5 className="footer-title">Student Life</h5>
                <ul className="footer-links">
                  <li>
                    <Link className="footer-link" to={getPath("student-life", "ncc")}>
                      NCC
                    </Link>
                  </li>
                  <li>
                    {settings?.transfer_certificate_link ? (
                      <a
                        className="footer-link"
                        href={settings.transfer_certificate_link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Transfer Certificate
                      </a>
                    ) : (
                      <Link
                        className="footer-link"
                        to={getPath("student-life", "transfer-certificate")}
                      >
                        Transfer Certificate
                      </Link>
                    )}
                  </li>
                </ul>
              </div>

              {/* Campus */}
              <div className="col-sm-6 col-lg-2 mb-4 mb-lg-0">
                <h5 className="footer-title">Campus</h5>
                <ul className="footer-links">
                  <li>
                    <Link
                      className="footer-link"
                      to={getPath("campus", "school-infrastructure")}
                    >
                      Infrastructure
                    </Link>
                  </li>
                  <li>
                    <Link className="footer-link" to={getPath("campus", "location")}>
                      Location
                    </Link>
                  </li>
                  <li>
                    <Link className="footer-link" to={getPath("campus", "contact")}>
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-md-12">
            <div className="dndbtnsclink d-flex position-relative">
              <button
                className="btn-download-brochure text-white fw-normal text-start"
                onClick={() =>
                  window.open(settings?.school_brochure_file, "_blank")
                }
              >
                <GoDownload className="fs-4 me-2" />
                <div className="fw-medium lh-sm">
                  Download
                  <div className="fsbrochure fw-normal">School Brochure</div>
                </div>
              </button>
              <div className="footer-social d-flex align-items-center gap-3">
                <h5 className="fs-6 fw-light mb-0">Follow Us :</h5>
                <div className="social-links d-flex">
                  {settings?.social_links?.Facebook && (
                    <Link
                      to={settings.social_links.Facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      aria-label="Facebook"
                    >
                      <FaFacebook className="ssi fs-5" />
                    </Link>
                  )}

                  {settings?.social_links?.Instagram && (
                    <Link
                      to={settings.social_links.Instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      aria-label="Instagram"
                    >
                      <FaInstagram className="ssi fs-5" />
                    </Link>
                  )}

                  {settings?.social_links?.Linkedin && (
                    <Link
                      to={settings.social_links.Linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      aria-label="LinkedIn"
                    >
                      <FaLinkedin className="ssi fs-5" />
                    </Link>
                  )}

                  {settings?.social_links?.YouTube && (
                    <Link
                      to={settings.social_links.YouTube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      aria-label="YouTube"
                    >
                      <FaYoutube className="ssi fs-5" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Copyright */}
      <div className="footer-bottom py-2">
        <div className="container">
          <div className="row align-items-center text-center text-md-start">
            <div className="col-md-6">
              <p className="copyright">
                © Copyright 2026 The Scottish High School - Dwarka Expressway. All Rights Reserved.
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <p className="powered-by">
                Powered by{" "}
                <Link to="https://www.doorsstudio.com/" target="_blank">
                  <span className="doors pe-1">Doors</span>
                  <span className="text-white">Studio</span>
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
