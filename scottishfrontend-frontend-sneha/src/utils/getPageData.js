import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Safely extracts page data object from API response dynamically.
 * Handles nested backend structures like:
 * - res.data[slug]
 * - res.data[camelCase/snake_case]
 * - res.data[firstKey]
 * - res.data directly
 */

// export const getPageData = (apiResponse, slug) => {
//   if (!apiResponse) return null;
//   const rootData = apiResponse.data !== undefined ? apiResponse.data : apiResponse;

//   if (!rootData || typeof rootData !== "object") return rootData;

//   if (slug && rootData[slug] !== undefined) {
//     return rootData[slug];
//   }

//   if (slug) {
//     const cleanSlug = String(slug).trim().replace(/^\/+/, "");
//     const camelSlug = cleanSlug.replace(/-([a-z])/g, (_, g) => g.toUpperCase());
//     const snakeSlug = cleanSlug.replace(/-/g, "_");
//     if (rootData[camelSlug] !== undefined) return rootData[camelSlug];
//     if (rootData[snakeSlug] !== undefined) return rootData[snakeSlug];
//   }

//   const keys = Object.keys(rootData);
//   for (const key of keys) {
//     if (rootData[key] && typeof rootData[key] === "object" && !Array.isArray(rootData[key])) {
//       return rootData[key];
//     }
//   }

//   return rootData;
// };

export const getPageData = (apiResponse, slug) => {
  if (!apiResponse) return null;

  const rootData =
    apiResponse?.data !== undefined ? apiResponse.data : apiResponse;

  if (!rootData || typeof rootData !== "object") {
    return rootData;
  }

  if (slug) {
    const cleanSlug = String(slug).trim().replace(/^\/+/, "");

    const camelSlug = cleanSlug.replace(/-([a-z])/g, (_, letter) =>
      letter.toUpperCase(),
    );

    const snakeSlug = cleanSlug.replace(/-/g, "_");

    // Exact slug
    if (rootData[cleanSlug] !== undefined) {
      return rootData[cleanSlug];
    }

    // camelCase slug
    if (rootData[camelSlug] !== undefined) {
      return rootData[camelSlug];
    }

    // snake_case slug
    if (rootData[snakeSlug] !== undefined) {
      return rootData[snakeSlug];
    }
  }

  // API already returned the page object
  if (
    rootData.meta_title ||
    rootData.meta_desc ||
    rootData.meta_description ||
    rootData.title ||
    rootData.name ||
    rootData.slug
  ) {
    return rootData;
  }

  // Existing fallback
  const keys = Object.keys(rootData);

  for (const key of keys) {
    if (
      rootData[key] &&
      typeof rootData[key] === "object" &&
      !Array.isArray(rootData[key])
    ) {
      return rootData[key];
    }
  }

  return rootData;
};

/**
 * Dynamically resolves a slug from backend settings or runtime API cache.
 * If backend settings or runtime cache provides a custom slug (e.g. "school-overview-ss"),
 * returns the exact backend slug; otherwise falls back to defaultSlug.
 */
export const getDynamicSlug = (settings, defaultSlug) => {
  if (!defaultSlug) return "";
  const clean = String(defaultSlug).trim().replace(/^\/+/, "");
  const snake = clean.replace(/-/g, "_");
  const camel = clean.replace(/-([a-z])/g, (_, g) => g.toUpperCase());

  // 1. Check runtime backend slug registry & sessionStorage
  if (typeof window !== "undefined") {
    const cachedSlug =
      window.__BACKEND_SLUGS__?.[clean] ||
      window.__BACKEND_SLUGS__?.[snake] ||
      sessionStorage.getItem(`slug_${clean}`) ||
      sessionStorage.getItem(`slug_${snake}`);
    if (cachedSlug) return cachedSlug;
  }

  // 2. Check backend settings API payload
  if (settings) {
    const fromSettings =
      settings[clean] ||
      settings[`${clean}_slug`] ||
      settings[snake] ||
      settings[`${snake}_slug`] ||
      settings[camel] ||
      settings[`${camel}_slug`];
    if (fromSettings) return fromSettings;
  }

  return clean;
};

/**
 * React hook that automatically synchronizes the browser URL bar to match
 * the dynamic slug returned in the backend API payload (e.g., pageData.slug).
 */
export const useSyncUrlSlug = (category, pageData, currentSlug) => {
  const location = useLocation();

  useEffect(() => {
    if (!pageData) return;
    let backendSlug = pageData.slug || pageData.url_slug || pageData.page_slug;
    if (backendSlug === "school-infrasructure") {
      backendSlug = "school-infrastructure";
    }
    if (backendSlug && typeof window !== "undefined") {
      const cleanCategory = String(category || "").replace(/^\/+|\/+$/g, "");
      const cleanBackendSlug = String(backendSlug).replace(/^\/+/, "");
      const expectedPath = cleanCategory
        ? `/${cleanCategory}/${cleanBackendSlug}`
        : `/${cleanBackendSlug}`;

      // Save exact backend slug into runtime registry and sessionStorage
      window.__BACKEND_SLUGS__ = window.__BACKEND_SLUGS__ || {};
      if (currentSlug) {
        const cleanKey = String(currentSlug).trim().replace(/^\/+/, "");
        const snakeKey = cleanKey.replace(/-/g, "_");
        window.__BACKEND_SLUGS__[cleanKey] = cleanBackendSlug;
        window.__BACKEND_SLUGS__[snakeKey] = cleanBackendSlug;
        sessionStorage.setItem(`slug_${cleanKey}`, cleanBackendSlug);
        sessionStorage.setItem(`slug_${snakeKey}`, cleanBackendSlug);
      }

      const sync = () => {
        if (window.location.pathname !== expectedPath) {
          window.history.replaceState(null, "", expectedPath);
        }
      };

      sync();
      const timer = setTimeout(sync, 50);
      return () => clearTimeout(timer);
    }
  }, [category, pageData, currentSlug, location.pathname, location.key]);
};
