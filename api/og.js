// This runs on Vercel's servers before the page loads
export const config = {
  runtime: "edge",
};

export default async function handler(request) {
  const url = new URL(request.url);
  const path = url.pathname;

  // Extract the slug from the URL (e.g., "nursery-school")
  const slug = path.replace("/academics/", "");

  // 1. Fetch the dynamic data from YOUR backend API
  const apiResponse = await fetch(
    `https://sysadmin.scottishhighdxp.com/api/v1/academics/${slug}`,
  );

  // If API fails, just show the normal page
  if (!apiResponse.ok) {
    return new Response(null, { status: 302, headers: { Location: path } });
  }

  const data = await apiResponse.json();
  const pageData = data.data;

  // 2. Get the original index.html file
  const indexHtml = await fetch(new URL("/index.html", request.url));
  let html = await indexHtml.text();

  // 3. INJECT the dynamic tags into the HTML before the bot sees it
  html = html.replace(
    "</head>",
    `
    <title>${pageData.meta_title || pageData.name} | The Scottish High School</title>
    <meta property="og:title" content="${pageData.meta_title || pageData.name} | The Scottish High School" />
    <meta property="og:description" content="${pageData.meta_desc || pageData.banner_brief || ""}" />
    <meta property="og:image" content="${pageData.banner_image || pageData.image || ""}" />
    <meta property="og:url" content="https://scottish-six.vercel.app${path}" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${pageData.meta_title || pageData.name} | The Scottish High School" />
    <meta name="twitter:description" content="${pageData.meta_desc || pageData.banner_brief || ""}" />
    <meta name="twitter:image" content="${pageData.banner_image || pageData.image || ""}" />
    </head>
    `,
  );

  // 4. Send the updated HTML to WhatsApp/Facebook
  return new Response(html, {
    headers: { "Content-Type": "text/html" },
  });
}
