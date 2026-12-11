import { Helmet } from "react-helmet-async";
console.log("HELLO! I AM THE UI SEO FILE!");

const DEFAULT_OG_IMAGE =
  "https://scottishhighdxp.com/assets/logo4-BYj4rXuI.png";
const SITE_NAME = "The Scottish High School";

const Seo = ({
  title,
  description,
  keywords,
  image,
  url,
  type = "website",
  ogTitle,
  ogDescription,
  ogImage,
  publishedTime,
  modifiedTime,
  author,
}) => {
  // Basic page title & meta description
  const siteTitle = title ? `${title}` : `${SITE_NAME} - Gurugram, Delhi-NCR`;
  // const metaDesc = description || ""; ///here is new  and top is commented
  const metaDesc = description?.replace(/<[^>]*>/g, "").trim() || "";
  const metaKeywords = keywords || "";
  // const canonicalUrl = url || (typeof window !== "undefined" ? window.location.href : "https://scottishhighdxp.com/");  ///here is new fuction and top is commented
  const canonicalUrl =
    url ||
    (typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}`
      : "https://scottishhighdxp.com/");

  // Open Graph specific title, description, and image
  const finalOgTitle = ogTitle ? `${ogTitle} | ${SITE_NAME}` : siteTitle;
  const finalOgDesc = ogDescription || metaDesc;
  const finalOgImage = ogImage || image || DEFAULT_OG_IMAGE;

  return (
    <Helmet>
      {/* Basic SEO Tags */}
      <title>{siteTitle}</title>
      {metaDesc && <meta name="description" content={metaDesc} />}
      {metaKeywords && <meta name="keywords" content={metaKeywords} />}

      {/* Open Graph (OG Tags) for Facebook, WhatsApp, LinkedIn */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={finalOgTitle} />
      <meta property="og:description" content={finalOgDesc} />
      <meta property="og:image" content={finalOgImage} />
      <meta property="og:image:secure_url" content={finalOgImage} />
      <meta property="og:image:alt" content={ogTitle || title || SITE_NAME} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:locale" content="en_US" />

      {/* Article OG metadata (for Blogs) */}
      {type === "article" && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === "article" && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {type === "article" && author && (
        <meta property="article:author" content={author} />
      )}

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalOgTitle} />
      <meta name="twitter:description" content={finalOgDesc} />
      <meta name="twitter:image" content={finalOgImage} />
      <meta name="twitter:site" content="@ScottishHigh" />

      {/* Canonical Link */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Robots Tag */}
      <meta name="robots" content="index, follow" />
    </Helmet>
  );
};

export default Seo;
