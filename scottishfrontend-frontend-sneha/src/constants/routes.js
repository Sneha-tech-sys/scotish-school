import { getDynamicSlug } from "../utils/getPageData.js";

/**
 * Dynamic route builder helper.
 * Supports both property access (ROUTES.ABOUT.SCHOOL_OVERVIEW)
 * and dynamic function invocation (ROUTES.ABOUT("any-backend-slug")),
 * automatically resolving runtime backend slugs.
 */
const createDynamicRoute = (basePath, predefined = {}) => {
  const normalizedBase = basePath.startsWith("/") ? basePath : `/${basePath}`;

  const fn = (slug) => {
    if (!slug) return normalizedBase;
    const cleanSlug = String(slug).trim().replace(/^\/+/, "");
    const resolvedSlug = predefined[cleanSlug] || getDynamicSlug(null, cleanSlug);
    const finalSlug = String(resolvedSlug).startsWith("/")
      ? String(resolvedSlug).substring(1)
      : resolvedSlug;
    return `${normalizedBase}/${finalSlug}`;
  };

  return new Proxy(fn, {
    get(target, prop) {
      if (typeof prop === "symbol" || prop === "then") {
        return target[prop];
      }
      if (prop in predefined) {
        return predefined[prop];
      }
      if (typeof prop === "string" && !(prop in target)) {
        const slug = prop.toLowerCase().replace(/_/g, "-");
        return fn(slug);
      }
      return target[prop];
    },
  });
};

export const ROUTES = {
  HOME: "/",
  NEWS: "/news",
  BLOG_LIST: "/blogs",
  BLOG_VIEW: "/blogs/:slug",
  LOCATION: "/location",
  CONTACT: "/contact",
  ENQUIRY: "/enquiry-form",
  POLICY: "/our-policies",

  THE_SCHOOL: "campus/the-school",
  CURRICULUM: "campus/curriculum",
  ADMISSIONS: "campus/admissions",
  INNOVATIVE_LABS: "campus/innovative-labs",
  LEADERSHIP_FACULTY: "campus/leadership-faculty",
  VIRTUAL_TOUR: "campus/virtual-tour",
  // INFRASTRUCTURE: "campus/infrastructure",
  SPORTS: "campus/sports",

  // Generic dynamic route builder
  getRoute: (category, slug) => {
    if (!category) return "/";
    const cleanCat = String(category).trim().replace(/^\/+|\/+$/g, "");
    if (!slug) return `/${cleanCat}`;
    const cleanSlug = String(slug).trim().replace(/^\/+/, "");
    return `/${cleanCat}/${cleanSlug}`;
  },

  ABOUT: createDynamicRoute("/about"),

  ADMISSION: createDynamicRoute("/admission", {
    "school-glance": "/admission/school-at-a-glance",
    "school-at-a-glance": "/admission/school-at-a-glance",
    "enquiry-form": "/enquiry-form",
  }),

  ACADEMICS: createDynamicRoute("/academics"),

  STUDENT_LIFE: createDynamicRoute("/student-life"),

  CAMPUS: createDynamicRoute("/campus", {
    main: "/school-experience",
    "school-infrastructure": "/campus/school-infrastructure",
  }),

  NOT_FOUND: "*",
};

export const getAdmissionMenuItems = (settings) => [
  { label: "Admission Process", path: ROUTES.ADMISSION(getDynamicSlug(settings, "admission-process")) },
  { label: "Enquiry Form", path: settings?.admission_enquiry_link || ROUTES.ENQUIRY, external: !!settings?.admission_enquiry_link },
  { label: "E - Brochure", path: ROUTES.ADMISSION(getDynamicSlug(settings, "e-brochure")) },
  { label: "Fee Structure", path: ROUTES.ADMISSION(getDynamicSlug(settings, "fee-structure")) },
  { label: "School at a Glance", path: ROUTES.ADMISSION(getDynamicSlug(settings, "school-at-a-glance")) },
  { label: "Eligibility Criteria", path: ROUTES.ADMISSION(getDynamicSlug(settings, "eligibility-criteria")) },
  { label: "Admissions FAQ's", path: ROUTES.ADMISSION(getDynamicSlug(settings, "admission-faq")) },
  { label: "Guidelines & Policies", path: ROUTES.ADMISSION(getDynamicSlug(settings, "policy-guidelines")) },
];

export const getAboutMenuItems = (settings) => [
  { label: "School Overview", path: ROUTES.ABOUT(getDynamicSlug(settings, "school-overview")) },
  { label: "Core Value", path: ROUTES.ABOUT(getDynamicSlug(settings, "core-value")) },
  { label: "Little Secrets", path: ROUTES.ABOUT(getDynamicSlug(settings, "little-secrets")) },
  { label: "Motto", path: ROUTES.ABOUT(getDynamicSlug(settings, "motto")) },
  { label: "Core Management Teams", path: ROUTES.ABOUT(getDynamicSlug(settings, "core-management")) },
  { label: "Differences", path: ROUTES.ABOUT(getDynamicSlug(settings, "differences")) },
  { label: "Career", path: ROUTES.ABOUT(getDynamicSlug(settings, "career")) },
];

export const getAcademicsMenuItems = (settings) => [
  { label: "Curriculum", path: ROUTES.ACADEMICS(getDynamicSlug(settings, "curriculum")) },
  { label: "School Podcast", path: ROUTES.ACADEMICS(getDynamicSlug(settings, "school-podcast")) },
  { label: "Faculty", path: ROUTES.ACADEMICS(getDynamicSlug(settings, "faculty")) },
  { label: "School Highwriter", path: ROUTES.ACADEMICS(getDynamicSlug(settings, "school-highwriter")) },
  { label: "Middle School", path: ROUTES.ACADEMICS(getDynamicSlug(settings, "middle-school")) },
  { label: "Primary School", path: ROUTES.ACADEMICS(getDynamicSlug(settings, "primary-school")) },
  { label: "Early Years", path: ROUTES.ACADEMICS(getDynamicSlug(settings, "nursery-school")) },
  { label: "Delhi-NCR", path: ROUTES.ACADEMICS(getDynamicSlug(settings, "delhi-ncr")) },
  { label: "School Newsletter", path: ROUTES.ACADEMICS(getDynamicSlug(settings, "school-newsletter")) },
];

export const getSchoolLifeMenuItems = (settings) => [
  { label: "Experimental Learning", path: ROUTES.STUDENT_LIFE(getDynamicSlug(settings, "experimental-learning")) },
  { label: "Socially Active", path: ROUTES.STUDENT_LIFE(getDynamicSlug(settings, "socially-active")) },
  { label: "Excursions", path: ROUTES.STUDENT_LIFE(getDynamicSlug(settings, "excursions")) },
  { label: "Transfer Certificate", path: settings?.transfer_certificate_link || ROUTES.STUDENT_LIFE("transfer-certificate"), external: !!settings?.transfer_certificate_link },
  { label: "Sports", path: ROUTES.STUDENT_LIFE(getDynamicSlug(settings, "sports")) },
  { label: "Shaping Young Minds", path: ROUTES.STUDENT_LIFE(getDynamicSlug(settings, "shaping-young-minds")) },
  { label: "Clan", path: ROUTES.STUDENT_LIFE(getDynamicSlug(settings, "clan")) },
  { label: "NCC", path: ROUTES.STUDENT_LIFE(getDynamicSlug(settings, "ncc")) },
  { label: "Building Global Citizens", path: ROUTES.STUDENT_LIFE(getDynamicSlug(settings, "building-global-citizens")) },
];

export const getCampusMenuItems = (settings) => [
  { label: "Location", path: ROUTES.CAMPUS(getDynamicSlug(settings, "location")) },
  { label: "School Transport", path: ROUTES.CAMPUS(getDynamicSlug(settings, "school-transport")) },
  { label: "Health Care", path: ROUTES.CAMPUS(getDynamicSlug(settings, "health-care")) },
  { label: "Video Gallery", path: ROUTES.CAMPUS(getDynamicSlug(settings, "video-gallery")) },
  { label: "School Infrastructure", path: ROUTES.CAMPUS(getDynamicSlug(settings, "school-infrastructure")) },
  { label: "Safety & Security", path: ROUTES.CAMPUS(getDynamicSlug(settings, "safety-security")) },
  { label: "Labs & Library", path: ROUTES.CAMPUS(getDynamicSlug(settings, "lab-library")) },
  { label: "Event Gallery", path: ROUTES.CAMPUS(getDynamicSlug(settings, "event-gallery")) },
  { label: "School Uniform", path: ROUTES.CAMPUS(getDynamicSlug(settings, "school-uniform")) },
  { label: "Contact Us", path: ROUTES.CAMPUS(getDynamicSlug(settings, "contact")) },
];

export const admissionMenuItems = getAdmissionMenuItems();
export const aboutMenuItems = getAboutMenuItems();
export const academicsMenuItems = getAcademicsMenuItems();
export const SchoolLifeMenuItems = getSchoolLifeMenuItems();
export const campusMenuItems = getCampusMenuItems();
