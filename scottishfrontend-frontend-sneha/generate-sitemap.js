import { SitemapStream, streamToPromise } from "sitemap";
import { writeFileSync } from "fs";
import axios from "axios";
import {
  ROUTES,
  aboutMenuItems,
  admissionMenuItems,
  academicsMenuItems,
  SchoolLifeMenuItems,
  campusMenuItems,
} from "./src/constants/routes.js";

const BASE_URL = "https://scottishhighdxp.com/"; // Domain

const smStream = new SitemapStream({
  hostname: BASE_URL,
});

function extractRoutes(obj) {
  let urls = [];

  Object.values(obj).forEach((value) => {
    if (typeof value === "string") {
      if (
        value.startsWith("/") &&
        value !== "*" &&
        !value.includes(":") &&
        value !== "ENQUIRY_FORM" &&
        value !== "TRANSFER_CERTIFICATE"
      ) {
        urls.push(value);
      }
    } else if (typeof value === "object" && value !== null) {
      urls = [...urls, ...extractRoutes(value)];
    }
  });

  return urls;
}

export async function generateSitemap() {
  const allUrls = new Set();

  // 1. Static Top-Level Routes
  extractRoutes(ROUTES).forEach((url) => allUrls.add(url));

  // 2. Add All Category Menu Routes (About, Admission, Academics, Student Life, Campus)
  const menuCategories = [
    aboutMenuItems,
    admissionMenuItems,
    academicsMenuItems,
    SchoolLifeMenuItems,
    campusMenuItems,
  ];

  menuCategories.forEach((menuList) => {
    menuList.forEach((item) => {
      if (item.path && item.path.startsWith("/") && !item.external) {
        // Clean duplicate path segments like /admission/admission/ or /campus/campus/
        const cleanedPath = item.path.replace(/\/(about|admission|academics|student-life|campus)\/\1\//g, "/$1/");
        allUrls.add(cleanedPath);
      }
    });
  });

  // Write static and menu routes to stream
  allUrls.forEach((route) => {
    smStream.write({
      url: route,
      changefreq: "monthly",
      priority: route === "/" ? 1.0 : 0.8,
    });
  });

  // 3. Dynamic Blogs from API
  try {
    let blogs = [];
    try {
      const { data } = await axios.get(
        "https://sysadmin.scottishhighdxp.com/api/v1/blogs"
      );
      blogs = data?.data?.blogs || data?.blogs || [];
    } catch (e) {
      const { data } = await axios.get(
        "https://scottishbackend.staging.doorsstudio.com/api/v1/blogs"
      );
      blogs = data?.data?.blogs || data?.blogs || [];
    }

    blogs.forEach((blog) => {
      if (blog.slug) {
        smStream.write({
          url: `/blogs/${blog.slug}`,
          lastmod: blog.date_added || blog.updated_at,
          changefreq: "weekly",
          priority: 0.9,
        });
      }
    });
  } catch (err) {
    console.log("Blogs API Error:", err.message);
  }

  smStream.end();

  const sitemap = await streamToPromise(smStream);
  const xmlContent = sitemap.toString();

  // Write to public/ for local dev & build
  try {
    writeFileSync("./public/sitemap.xml", xmlContent);
  } catch (e) {
    console.log("Could not write to ./public/sitemap.xml");
  }

  // Write to dist/ if running on production server post-build
  try {
    const { existsSync } = await import("fs");
    if (existsSync("./dist")) {
      writeFileSync("./dist/sitemap.xml", xmlContent);
      console.log("✅ dist/sitemap.xml updated live!");
    }
  } catch (e) {
    // dist folder optional
  }

  console.log("✅ sitemap.xml generated successfully with all pages!");
  return xmlContent;
}

// Auto-run if executed directly via node CLI
if (process.argv[1] && process.argv[1].replace(/\\/g, "/").includes("generate-sitemap.js")) {
  generateSitemap();
}
 