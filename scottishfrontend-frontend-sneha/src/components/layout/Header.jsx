import { useState, React, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import Button from "../ui/Button";
import Modal from "./Modal";
import { CgMenuRight } from "react-icons/cg";
import scottishLogo from "../../assets/images/scottish-logo.jpg";
import { ROUTES } from "../../constants/routes";
import { useSettings } from "../../hooks/useSettings";
import { getDynamicSlug } from "../../utils/getPageData";

const dropdownStyles = `
    .navbar-nav .dropdown-menu,
    .dropdown .dropdown-menu {
      opacity: 0 !important;
      transform: translateY(-10px) !important;
      transition: opacity 0.5s ease, transform 0.5s ease !important;
      visibility: hidden !important;
      display: block !important;
    }
    .navbar-nav .dropdown-menu.show,
    .dropdown .dropdown-menu.show {
      opacity: 1 !important;
      transform: translateY(0) !important;
      visibility: visible !important;
    }
  `;

const Header = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpenDropdowns, setMobileOpenDropdowns] = useState({});
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const { data, error, isLoading } = useSettings();
  const settings = data?.data?.settings;


  const toggleMobileDropdown = (index) => {
    setMobileOpenDropdowns((prev) => ({
      [index]: !prev[index],
    }));
  };

  const closeOffcanvas = () => {
    const offcanvasEl = document.getElementById("mobileOffcanvas");
    if (offcanvasEl) {
      const bsOffcanvas = window.bootstrap.Offcanvas.getInstance(offcanvasEl);
      if (bsOffcanvas) {
        bsOffcanvas.hide();
      }
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
  };

  const resolveHeaderPath = (path) => {
    if (!path || typeof path !== "string" || !path.startsWith("/")) return path;
    if (path === settings?.admission_enquiry_link || path === settings?.transfer_certificate_link) return path;

    const parts = path.split("/");
    if (parts.length === 3) {
      const category = parts[1];
      const defaultSlug = parts[2];
      const resolvedSlug = getDynamicSlug(settings, defaultSlug);
      return `/${category}/${resolvedSlug}`;
    }
    return path;
  };

  const navLinks = useMemo(() => {
    const backendMenus = settings?.header_menus || settings?.menus || settings?.nav_links;
    if (Array.isArray(backendMenus) && backendMenus.length > 0) {
      return backendMenus.map((section) => ({
        name: section.name || section.title,
        path: resolveHeaderPath(section.path || `/${section.category || section.name.toLowerCase()}`),
        dropdown: section.items?.map((item) => ({
          name: item.name || item.title,
          path: item.external ? item.path : resolveHeaderPath(item.path || `/${section.slug || "about"}/${item.slug}`),
          external: !!item.external,
        })),
      }));
    }

    const getSlug = (defaultSlug) => getDynamicSlug(settings, defaultSlug);

    return [
      {
        name: "About Us",
        // path: ROUTES.ABOUT(getSlug("school-overview")),
        dropdown: [
          { name: "School Overview", path: ROUTES.ABOUT(getSlug("school-overview")) },
          { name: "Core Value", path: ROUTES.ABOUT(getSlug("core-value")) },
          { name: "Little Secrets", path: ROUTES.ABOUT(getSlug("little-secrets")) },
          { name: "Motto", path: ROUTES.ABOUT(getSlug("motto")) },
          { name: "Core Management", path: ROUTES.ABOUT(getSlug("core-management")) },
          { name: "Differences", path: ROUTES.ABOUT(getSlug("differences")) },
          { name: "Career", path: ROUTES.ABOUT(getSlug("career")) },
        ],
      },
      {
        name: "Admission",
        // path: ROUTES.ADMISSION(getSlug("admission-process")),
        dropdown: [
          { name: "Admission Process", path: ROUTES.ADMISSION(getSlug("admission-process")) },
          {
            name: "Enquiry Form",
            path: settings?.admission_enquiry_link,
            external: true,
          },
          { name: "E-Brochure", path: ROUTES.ADMISSION(getSlug("e-brochure")) },
          { name: "Fee Structure", path: ROUTES.ADMISSION(getSlug("fee-structure")) },
          { name: "School at a Glance", path: ROUTES.ADMISSION(getSlug("school-at-a-glance")) },
          {
            name: "Eligibility Criteria",
            path: ROUTES.ADMISSION(getSlug("eligibility-criteria")),
          },
          { name: "Policy Guidelines", path: ROUTES.ADMISSION(getSlug("policy-guidelines")) },
          { name: "Admission FAQ", path: ROUTES.ADMISSION(getSlug("admission-faq")) },
        ],
      },
      {
        name: "Academics",
        // path: ROUTES.ACADEMICS(getSlug("curriculum")),
        dropdown: [
          { name: "Curriculum", path: ROUTES.ACADEMICS(getSlug("curriculum")) },
          { name: "School Podcast", path: ROUTES.ACADEMICS(getSlug("school-podcast")) },
          { name: "Faculty", path: ROUTES.ACADEMICS(getSlug("faculty")) },
          { name: "School HighWriter", path: ROUTES.ACADEMICS(getSlug("school-highwriter")) },
          { name: "Middle School", path: ROUTES.ACADEMICS(getSlug("middle-school")) },
          { name: "Primary School", path: ROUTES.ACADEMICS(getSlug("primary-school")) },
          { name: "Early Years", path: ROUTES.ACADEMICS(getSlug("nursery-school")) },
          { name: "Delhi-NCR", path: ROUTES.ACADEMICS(getSlug("delhi-ncr")) },
          { name: "School Newsletter", path: ROUTES.ACADEMICS(getSlug("school-newsletter")) },
        ],
      },
      {
        name: "Student Life",
        // path: ROUTES.STUDENT_LIFE(getSlug("experimental-learning")),
        dropdown: [
          {
            name: "Experiential Learning",
            path: ROUTES.STUDENT_LIFE(getSlug("experimental-learning")),
          },
          { name: "Socially Active", path: ROUTES.STUDENT_LIFE(getSlug("socially-active")) },
          { name: "Excursions", path: ROUTES.STUDENT_LIFE(getSlug("excursions")) },
          {
            name: "Transfer Certificate",
            path: settings?.transfer_certificate_link,
            external: true,
          },
          { name: "Sports", path: ROUTES.STUDENT_LIFE(getSlug("sports")) },
          {
            name: "Shaping Young Minds",
            path: ROUTES.STUDENT_LIFE(getSlug("shaping-young-minds")),
          },
          { name: "Clan", path: ROUTES.STUDENT_LIFE(getSlug("clan")) },
          { name: "NCC", path: ROUTES.STUDENT_LIFE(getSlug("ncc")) },
          {
            name: "Building Global Citizens",
            path: ROUTES.STUDENT_LIFE(getSlug("building-global-citizens")),
          },
        ],
      },
      {
        name: "Campus",
        // path: ROUTES.CAMPUS(getSlug("location")),
        dropdown: [
          { name: "Location", path: ROUTES.CAMPUS(getSlug("location")) },
          { name: "Health Care", path: ROUTES.CAMPUS(getSlug("health-care")) },
          {
            name: "School Infrastructure",
            path: ROUTES.CAMPUS(getSlug("school-infrastructure")),
          },
          {
            name: "Safety & Security", path: ROUTES.CAMPUS(getSlug("safety-security")),
          },
          { name: "Labs & Library", path: ROUTES.CAMPUS(getSlug("lab-library")) },
          { name: "Event Gallery", path: ROUTES.CAMPUS(getSlug("event-gallery")) },
          { name: "Video Gallery", path: ROUTES.CAMPUS(getSlug("video-gallery")) },
          { name: "School Uniform", path: ROUTES.CAMPUS(getSlug("school-uniform")) },
          { name: "Contact", path: ROUTES.CAMPUS(getSlug("contact")) },
          { name: "School Transport", path: ROUTES.CAMPUS(getSlug("school-transport")) },
        ],
      },
    ];
  }, [settings]);

  const quickLinks = [
    { name: "Admission Process", path: ROUTES.ADMISSION("admission-process") },
    { name: "Enquiry Now", path: settings?.admission_enquiry_link, external: true },
    { name: "Gallery", path: ROUTES.CAMPUS("event-gallery") },
    { name: "Contact", path: ROUTES.CAMPUS("contact") },
    { name: "Our Policies", path: ROUTES.POLICY },
  ];

  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const searchableItems = [
    ...navLinks.flatMap(
      (section) =>
        section.dropdown?.map((item) => ({
          title: item.name,
          path: item.path,
          category: section.name,
        })) || [],
    ),

    ...quickLinks.map((item) => ({
      title: item.name,
      path: resolveHeaderPath(item.path),
      category: "Quick Links",
    })),
  ];

  const filteredResults = useMemo(() => {
    if (!debouncedQuery.trim()) return [];

    return searchableItems.filter((item) =>
      item.title.toLowerCase().includes(debouncedQuery.toLowerCase()),
    );
  }, [debouncedQuery]);

  const ticker = settings?.tikker_title || "";
  const parts = ticker.split("Apply Now!");

  const title = parts[0];
  const linktext = parts[1] !== undefined ? "Apply Now !" : "";


  return (
    <>
      <style>{dropdownStyles}</style>
      {/* Top Bar - Desktop */}
      <div className="top-bar d-none d-lg-block">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center py-2 fw-light">
            <div className="admission-text">
              <span>{title}</span>
              {linktext && (
                <a href="/enquiry-form" className="apply-link ms-1">
                  {linktext}
                </a>
              )}
            </div>

            <div className="contact-info d-flex align-items-center gap-4">
              <span>
                <i className="bi bi-clock me-1"></i>
                {settings?.tikker_day_time}
              </span>

              <Link to={`mailto:${settings?.tikker_email}`}>
                <i className="bi bi-envelope me-1"></i>
                {settings?.tikker_email}
              </Link>

              <Link to={`tel:${settings?.tikker_number?.replace(/\s+/g, "")}`}>
                <i className="bi bi-telephone me-1"></i>
                {settings?.tikker_number}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Top Bar - Mobile Marquee */}
      <div className="top-bar-mobile d-lg-none">
        <div className="marquee-container">
          <div className="marquee-content">
            {[1, 2].map((_, index) => (
              <div key={index}>
                <span className="marquee-item">
                  <i className="bi bi-megaphone-fill me-2"></i>
                  {title}
                  {linktext && (
                    <a href="/enquiry-form" className="apply-link ms-2">
                      {linktext}
                    </a>
                  )}
                </span>

                <span className="marquee-separator">|</span>

                <span className="marquee-item">
                  <i className="bi bi-clock me-2"></i>
                  {settings?.tikker_day_time}
                </span>

                <span className="marquee-separator">|</span>

                <span className="marquee-item">
                  <i className="bi bi-envelope me-2"></i>
                  {settings?.tikker_email}
                </span>

                <span className="marquee-separator">|</span>

                <span className="marquee-item">
                  <i className="bi bi-telephone me-2"></i>
                  {settings?.tikker_number}
                </span>

                <span className="marquee-separator">|</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="navbar navbar-expand-lg main-navbar">
        <div className="container">
          <Link className="navbar-brand" to="/">
            <img
              src={settings?.header_logo}
              alt="Scottish High International"
              className="img-fluid"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="d-none d-lg-flex align-items-center flex-fill">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              {navLinks.map((link, index) => (
                <li
                  key={index}
                  className={`nav-item ${link.dropdown ? "dropdown" : ""}`}
                  onMouseEnter={() => link.dropdown && setOpenDropdown(index)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link className="nav-link" to={link.path}>
                    {link.name}
                  </Link>
                  {link.dropdown && (
                    <ul
                      className={`dropdown-menu ${openDropdown === index ? "show" : ""}`}
                    >
                      {link.dropdown.map((item, i) => (
                        <li key={i}>
                          {item.external ? (
                            <a
                              href={item.path}
                              className="dropdown-item"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {item.name}
                            </a>
                          ) : (
                            <Link className="dropdown-item" to={item.path}>
                              {item.name}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>

            <div className="rightside d-flex align-items-center gap-3 ">
              <button
                className="btn btn-link search-btn"
                onClick={() => setSearchOpen(!searchOpen)}
              >
                <i className={searchOpen ? "bi bi-x-lg" : "bi bi-search"}></i>
              </button>

              <div
                className="quickLinksContainer nav-item dropdown"
                onMouseEnter={() => setOpenDropdown("quickLinks")}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="btn btn-link dropdown-toggle quick-links-btn nav-link">
                  Quick Links <i className="bi bi-chevron-down"></i>
                </button>

                <ul
                  className={`dropdown-menu quick-links-menu ${openDropdown === "quickLinks" ? "show" : ""}`}
                >
                  {quickLinks.map((link, index) => (
                    <li key={index}>
                      {link.external || link.path?.startsWith("http") ? (
                        <a
                          className="dropdown-item"
                          href={link.path}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.name}
                        </a>
                      ) : (
                        <Link className="dropdown-item" to={link.path}>
                          {link.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                href={settings?.mobile_app_link}
                target="_blank"
                text="Mobile App"
                className="themebtnOne mappbtn"
              />
              <Button
                href={settings?.student_login_link}
                target="_blank"
                rel="noopener noreferrer"
                text="Student Login"
              />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="navbar-toggler d-lg-none border-0"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#mobileOffcanvas"
            aria-controls="mobileOffcanvas"
            aria-label="Toggle navigation"
          >
            <CgMenuRight />
          </button>
        </div>
      </nav>

      {/* Mobile */}
      <div
        className="offcanvas offcanvas-end d-lg-none"
        id="mobileOffcanvas"
        tabIndex="-1"
        aria-labelledby="mobileOffcanvasLabel"
      >
        <div className="offcanvas-header border-bottom">
          <Link className="navbar-brand" to="/" data-bs-dismiss="offcanvas">
            <img
              src={scottishLogo}
              alt="Scottish High International"
              className="img-fluid"
              style={{ maxHeight: "50px" }}
            />
          </Link>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <ul className="navbar-nav">
            {navLinks.map((link, index) => {
              const hasDropdown = Boolean(link.dropdown && link.dropdown.length > 0);
              const isOpen = Boolean(mobileOpenDropdowns[index]);

              return (
                <li key={index} className={`nav-item ${isOpen ? "dropdown-open" : ""}`}>
                  <div className={`mobile-nav-item-header d-flex align-items-center justify-content-between ${isOpen ? "active" : ""}`}>
                    <Link
                      className="nav-link py-3 flex-fill"
                      to={link.path || "#"}
                      onClick={(e) => {
                        if (hasDropdown) {
                          e.preventDefault();
                          toggleMobileDropdown(index);
                        } else {
                          closeOffcanvas();
                        }
                      }}
                    >
                      {link.name}
                    </Link>
                    {hasDropdown && (
                      <button
                        className={`btn btn-link p-2 mobile-dropdown-toggle ${isOpen ? "active" : ""}`}
                        onClick={(e) => {
                          e.preventDefault();
                          toggleMobileDropdown(index);
                        }}
                        aria-label="Toggle submenu"
                        type="button"
                      >
                        <i
                          className={`bi bi-chevron-down ${isOpen ? "rotate-180" : ""}`}
                        ></i>
                      </button>
                    )}
                  </div>
                  {hasDropdown && (
                    <ul
                      className={`list-unstyled mobile-dropdown-menu ${isOpen ? "show" : ""}`}
                    >
                      {link.dropdown.map((item, i) => {
                        const isExternal = item.external || item.path?.startsWith("http");
                        return (
                          <li key={i}>
                            {isExternal ? (
                              <a
                                href={item.path}
                                className="dropdown-item"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={closeOffcanvas}
                              >
                                <span className="sub-item-icon"></span>
                                <span className="sub-item-text">{item.name}</span>
                              </a>
                            ) : (
                              <Link
                                className="dropdown-item"
                                to={item.path}
                                onClick={closeOffcanvas}
                              >
                                <span className="sub-item-icon"></span>
                                <span className="sub-item-text">{item.name}</span>
                              </Link>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-4 pt-4 border-top">
            <h6 className="text-muted mb-3 text-uppercase fs-6">Quick Links</h6>
            <ul className="list-unstyled mb-0">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  {link.external || link.path?.startsWith("http") ? (
                    <a
                      className="text-decoration-none"
                      href={link.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeOffcanvas}
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      className="text-decoration-none"
                      to={link.path}
                      onClick={closeOffcanvas}
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="d-flex flex-column justify-content-start align-items-start gap-4 mt-4">
            <Button
              href={settings?.mobile_app_link}
              target="_blank"
              rel="noopener noreferrer"
              text="Mobile App"
            />
            <Button
              href={settings?.student_login_link}
              target="_blank"
              rel="noopener noreferrer"
              text="Student Login"
            />
          </div>
        </div>
      </div>

      {/* Search Modal */}
      <div className="search-modal">
        <Modal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          title="Search"
        >
          <div className="search-input-wrap">
            <i className="bi bi-search search-icon"></i>
            <input
              type="text"
              className="form-control search-input"
              placeholder="Search for courses, events, news..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            {searchQuery && (
              <button
                className="btn btn-clear"
                onClick={() => setSearchQuery("")}
              >
                <i className="bi bi-x-circle"></i>
              </button>
            )}
            <Button type="submit" text="Search" />
          </div>
          {debouncedQuery && (
            <div className="search-results mt-3">
              {filteredResults.length > 0 ? (
                filteredResults.map((item) => (
                  <Link
                    key={`${item.path}-${item.title}`}
                    to={item.path}
                    className="search-result-item d-block p-2 text-decoration-none"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery("");
                    }}
                  >
                    <div className="fw-medium">{item.title}</div>
                    <small className="text-muted">{item.category}</small>
                  </Link>
                ))
              ) : (
                <div className="p-2 text-muted">No results found</div>
              )}
            </div>
          )}
          {/* Search Suggestions
          <div className="search-suggestions mt-3">
            <p className="suggestions-title text-muted mb-2">
              Popular Searches:
            </p>
            <div className="suggestion-tags">
              <span
                className="suggestion-tag"
                onClick={() => handleSuggestionClick("Admission")}
              >
                Admission
              </span>
              <span
                className="suggestion-tag"
                onClick={() => handleSuggestionClick("Academics")}
              >
                Academics
              </span>
              <span
                className="suggestion-tag"
                onClick={() => handleSuggestionClick("Events")}
              >
                Events
              </span>
              <span
                className="suggestion-tag"
                onClick={() => handleSuggestionClick("Facilities")}
              >
                Facilities
              </span>
              <span
                className="suggestion-tag"
                onClick={() => handleSuggestionClick("Contact")}
              >
                Contact
              </span>
            </div>
          </div> */}
        </Modal>
      </div>
    </>
  );
};

export default Header;
