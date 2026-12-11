/**
 * Helper to construct dynamic endpoints for a base path.
 * Dynamically resolves ANY slug passed from backend or URL to /${category}/${slug}.
 * Supports both property access (e.g. ENDPOINT['any-slug']) and function execution (e.g. ENDPOINT('any-slug')).
 */
const createDynamicEndpoint = (basePath, aliases = {}) => {
  const normalizedBase = basePath.startsWith("/") ? basePath : `/${basePath}`;

  const fn = (slug) => {
    if (!slug) return normalizedBase;
    const cleanSlug = String(slug).trim().replace(/^\/+/, "");
    const resolvedSlug = aliases[cleanSlug] || cleanSlug;
    return `${normalizedBase}/${resolvedSlug}`;
  };

  return new Proxy(fn, {
    get(target, prop) {
      if (typeof prop === "symbol" || prop === "then") {
        return target[prop];
      }
      if (typeof prop === "string" && !(prop in target)) {
        const cleanSlug = prop.trim().replace(/^\/+/, "");
        const resolvedSlug = aliases[cleanSlug] || cleanSlug;
        return `${normalizedBase}/${resolvedSlug}`;
      }
      return target[prop];
    },
  });
};

export const API_ENDPOINTS = {
  HOME: "/homepage",
  SETTINGS: "/settings",
  POLICIES: "/policies",

  // Generic builder for any arbitrary category & slug from backend
  DYNAMIC: (category, slug) => {
    if (!category) return "/";
    const cleanCat = String(category).trim().replace(/^\/+|\/+$/g, "");
    if (!slug) return `/${cleanCat}`;
    const cleanSlug = String(slug).trim().replace(/^\/+/, "");
    return `/${cleanCat}/${cleanSlug}`;
  },

  ABOUT: createDynamicEndpoint("/about"),

  ADMISSION: createDynamicEndpoint("/admission", {
    "school-at-a-glance": "school-glance",
    "admission-faqs": "admission-faq",
    "policy": "policy-guidelines",
  }),

  ACADEMICS: createDynamicEndpoint("/academics"),

  SCHOOL_LIFE: createDynamicEndpoint("/student-life"),

  CAMPUS: createDynamicEndpoint("/campus", {
    "event-gallery": "events-gallery",
    "school-infrastructure": "school-infrastructure",
    "school-infrasructure": "school-infrastructure",
  }),

  SCHOOL_EXPERIENCE: createDynamicEndpoint("/school-experience"),

  BLOGS: "/blogs",
  BLOG_DETAIL: (slug) => `/blog/${String(slug || "").replace(/^\/+/, "")}`,

  SUBMIT_CAREER: "/about/submitCareer",
  CTA: "/cta-admission",
};
