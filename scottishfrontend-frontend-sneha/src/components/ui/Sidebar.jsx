import React from "react";
import { NavLink } from "react-router-dom";
import { useSettings } from "../../hooks/useSettings";
import { ROUTES } from "../../constants/routes";
import { getDynamicSlug } from "../../utils/getPageData";

const Sidebar = ({ menuItems = [], title }) => {
  const { data } = useSettings();
  const settings = data?.data?.settings;

  return (
    <div className="col-lg-3">
      <div className="sidebar-container sticky-top z-0">
        <div className="sidebar-title text-white fs-5 fw-medium py-3 text-center">
          {title}
        </div>

        <ul className="sidebar-menu list-unstyled mb-0 ps-0">
          {menuItems.map((item, index) => {
            let path = item.path || "/";
            let isExternal = item.external || false;

            if (item.label === "Enquiry Form" || item.path === ROUTES.ENQUIRY || item.path === "/enquiry-form" || item.path === "/admission/enquiry-form") {
              if (settings?.admission_enquiry_link) {
                path = settings.admission_enquiry_link;
                isExternal = true;
              } else {
                path = ROUTES.ENQUIRY || "/enquiry-form";
                isExternal = false;
              }
            } else if (item.label === "Transfer Certificate" || item.path === ROUTES.STUDENT_LIFE?.TRANSFER_CERTIFICATE) {
              if (settings?.transfer_certificate_link) {
                path = settings.transfer_certificate_link;
                isExternal = true;
              } else {
                path = "/student-life/transfer-certificate";
                isExternal = false;
              }
            } else if (typeof path === "string" && path.startsWith("/") && settings) {
              const parts = path.split("/");
              if (parts.length === 3) {
                const category = parts[1];
                const defaultSlug = parts[2];
                const resolvedSlug = getDynamicSlug(settings, defaultSlug);
                path = `/${category}/${resolvedSlug}`;
              }
            }

            return (
              <li key={index}>
                {isExternal ? (
                  <a
                    href={path}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="pe-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="21"
                        height="21"
                        viewBox="0 0 21 21"
                        fill="none"
                      >
                        <path
                          d="M17.1406 10.6354L4.89746 4.14258L8.4166 10.6354L4.89746 17.1158L17.1406 10.6354Z"
                          fill="currentColor"
                        />
                      </svg>
                    </span>
                    {item.label}
                  </a>
                ) : (
                  <NavLink
                    to={path}
                    className={({ isActive }) =>
                      isActive ? "active-sidebar-link" : ""
                    }
                  >
                    <span className="pe-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="21"
                        height="21"
                        viewBox="0 0 21 21"
                        fill="none"
                      >
                        <path
                          d="M17.1406 10.6354L4.89746 4.14258L8.4166 10.6354L4.89746 17.1158L17.1406 10.6354Z"
                          fill="currentColor"
                        />
                      </svg>
                    </span>
                    {item.label}
                  </NavLink>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
