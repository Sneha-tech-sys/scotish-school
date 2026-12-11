import React from "react";
import { useParams, Link } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import Seo from "../../components/ui/Seo";
import PageState from "../../components/ui/PageState";
import { useBlogDetail } from "../../hooks/useBlogDetail";
import { useBlogs } from "../../hooks/useBlogs";

import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const BlogView = () => {
  const { slug } = useParams();

  const { data: blog, isLoading, error, refetch } = useBlogDetail(slug);
  const { data: blogs = [] } = useBlogs();
  const blogData = getPageData(blog, slug) || blog?.blogDetail || blog;
  useSyncUrlSlug("blogs", blogData, slug);

  const relatedBlogs = blogs.filter((item) => item.slug !== slug).slice(0, 4);

  if (!blog) {
    return (
      <div className="container py-5 text-center">
        <h2>Blog Not Found</h2>
      </div>
    );
  }

  const blogList = Object.entries(blogs).map(([slug, blog]) => ({
    slug,
    ...blog,
  }));

  return (
    <div>
      <Seo
        title={blogData?.meta_title}
        description={blogData?.meta_desc}

        image={blogData?.image}
        url={`${window.location.origin}/blog/${slug}`}
        type="article"
      />
      <PageState loading={isLoading} error={error} onRetry={refetch}>
        <section className="breadcrumb-section py-3">
          <div className="container">
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb mb-0">
                <li className="breadcrumb-item">
                  <Link to={ROUTES.HOME}>Home</Link>
                </li>

                <li className="breadcrumb-item">
                  <Link to={ROUTES.BLOG_LIST}>Blogs</Link>
                </li>

                <li className="breadcrumb-item active" aria-current="page">
                  {blog.title}
                </li>
              </ol>
            </nav>
          </div>
        </section>

        <section className="blog-view-section py-5">
          <div className="container">
            <div className="row">
              {/* LEFT SIDE */}
              <div className="col-lg-9 pe-lg-5">
                <div className="blog-banner hoverImg mb-2 rounded-0">
                  <img
                    src={blogData?.image}
                    alt={blogData?.alt}
                    className="img-fluid w-100 h-100 object-fit-cover rounded-0"
                  />
                </div>

                {/* Content */}
                <div className="blog-content-wrapper">
                  <div className="blog-meta mb-3">
                    <span className="blog-category primary-color">
                      {blogData?.section_tagline}
                    </span>
                    <span className="blog-date ms-3 text-gray">
                      {blogData?.post_date?.split(" ")[0]}
                    </span>
                  </div>

                  <h1 className="blog-title mb-3 fs-3" dangerouslySetInnerHTML={{ __html: blogData?.title }} />
                  <p className="blog-description mb-0" dangerouslySetInnerHTML={{ __html: blogData?.brief }} />
                  <div
                    className="blog-dynamic-content mt-3"
                    dangerouslySetInnerHTML={{
                      __html: blogData?.descriptions,
                    }}
                  />
                </div>
              </div>

              {/* RIGHT SIDE */}
              <div className="col-lg-3">
                <div className="related-blog-wrapper mt-5 mt-md-0">
                  <h3 className="related-title fs-5 mb-4">Related Blogs</h3>

                  <div className="relatedBlogMain d-flex flex-wrap flex-md-nowrap gap-3 d-lg-block ">
                    {relatedBlogs.length > 0 ? (
                      relatedBlogs.map((item) => (
                        <div
                          className="related-blog-card w-100 mb-3"
                          key={item.slug}
                        >
                          <Link
                            to={`${ROUTES.BLOG_LIST}/${item.slug}`}
                            className="text-decoration-none"
                          >
                            <div className="related-image hoverImg rounded-0">
                              <img
                                src={item.image}
                                alt={item.title}
                                className="w-100 h-100 object-fit-cover rounded-0"
                              />
                            </div>

                            <div className="related-content">
                              <span className="related-date d-block font-2 font-14">
                                {item.date}
                              </span>

                              <h4 className="related-blog-title fs-6">
                                {item.title}
                              </h4>
                            </div>
                          </Link>
                        </div>
                      ))
                    ) : (
                      <div className="no-related-blog">
                        <p>No related blogs available.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </PageState>
    </div>
  );
};

export default BlogView;
