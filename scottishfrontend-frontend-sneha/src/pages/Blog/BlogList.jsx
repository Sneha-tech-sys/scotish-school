import React, { useState } from "react";
import Button from "../../components/ui/Button";
import { ROUTES } from "../../constants/routes";
import { useBlogs } from "../../hooks/useBlogs";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";
import { Link } from "react-router-dom";

const BlogList = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, error, refetch } = useBlogs();

  const blogList = Array.isArray(data) ? data : (data?.data || data?.blogs || []);

  console.log("Blogs API:", data);

  const blogsPerPage = 6;

  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;

  const currentBlogs = blogList.slice(indexOfFirstBlog, indexOfLastBlog);

  const totalPages = Math.ceil(blogList.length / blogsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div>
      <Seo
        title={blogList[0]?.meta_title}
        description={blogList[0]?.meta_desc}

        image={blogList[0]?.image}
        url={`${window.location.origin}/blog/${blogList[0]?.slug}`}
        type="article"
      />
      <PageState loading={isLoading} error={error} onRetry={refetch}>
        <section className="blog-list-section py-5">
          <div className="container">
            {/* Heading */}
            <div className="blog-heading text-center mb-5">
              <span className="blog-subtitle">
                {blogList[0]?.section_tagline}
              </span>

              <h2 className="blog-title fs-2">
                {blogList[0]?.section_heading}
              </h2>

              {/* <p className="blog-description font-14">
              Stay updated with educational insights,
              student success stories, and school activities.
            </p> */}
            </div>

            {/* Blog Grid */}
            <div className="row g-4">
              {currentBlogs.map((blog) => (
                <div className="col-lg-4 col-md-6" key={blog.id}>
                  <div className="blog-card h-100">
                    {/* Image */}
                    <div className="blog-image-wrapper">
                      <img
                        src={blog.image}
                        alt={blog.alt}
                        className="img-fluid blog-image"
                      />

                      <span className="blog-category">
                        {blog.section_tagline}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="blog-content">
                      <div className="blog-date font-2">
                        {new Date(blog.post_date).toLocaleDateString("en-US", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </div>

                      <h3 className="blog-card-title mb-3 fs-5" dangerouslySetInnerHTML={{ __html: blog.title }} />

                      <p className="blog-card-description mb-3" dangerouslySetInnerHTML={{ __html: blog.brief }} />

                      <Button
                        text="Read More"
                        href={`${ROUTES.BLOG_LIST}/${blog.slug}`}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pagination-wrapper mt-5">
                <ul className="pagination custom-pagination justify-content-center">
                  {/* Prev */}
                  <li
                    className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
                  >
                    <button
                      className="page-link"
                      onClick={() => handlePageChange(currentPage - 1)}
                    >
                      Prev
                    </button>
                  </li>

                  {/* Numbers */}
                  {[...Array(totalPages)].map((_, index) => (
                    <li
                      key={index}
                      className={`page-item ${
                        currentPage === index + 1 ? "active" : ""
                      }`}
                    >
                      <button
                        className="page-link"
                        onClick={() => handlePageChange(index + 1)}
                      >
                        {index + 1}
                      </button>
                    </li>
                  ))}

                  {/* Next */}
                  <li
                    className={`page-item ${
                      currentPage === totalPages ? "disabled" : ""
                    }`}
                  >
                    <button
                      className="page-link"
                      onClick={() => handlePageChange(currentPage + 1)}
                    >
                      Next
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </section>
      </PageState>
    </div>
  );
};

export default BlogList;
