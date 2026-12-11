import Button from "../components/ui/Button";
import SectionTitle from "../components/ui/SectionTitle";
import Card from "../components/ui/Card";
import AffiliationSlider from "../components/ui/AffiliationSlider";
import VideoPlayer from "../components/ui/VideoPlayer";
import TestimonialSlider from "../components/ui/TestimonialSliderHome";
import { HiPlay } from "react-icons/hi2";
import { FaPlay } from "react-icons/fa";
import { useRef, useState, useEffect } from "react";
import { IoSchoolSharp } from "react-icons/io5";
import batchIcon from "../assets/icons/batch.svg";
import qualifiedIcon from "../assets/icons/qualified.svg";
import developmentIcon from "../assets/icons/development.svg";
import environmentIcon from "../assets/icons/environment.svg";
import Accordion from "../components/ui/Accordion";
import Stats from "../components/ui/Stats";
import CTA from "../components/ui/Cta";
import Hero from "../components/ui/Hero";
import useGsapHook from "../hooks/animationHooks";
import Slider from "../components/ui/Slider";
import Seo from "../components/ui/Seo";
import hoverimg from "../assets/images/hoverimg.jpg";
import registrationPopupImg from "../assets/images/registration-open-popup.png";
import { Modal } from "react-bootstrap";
import { useHome } from "../hooks/useHome";
import Loader from "../components/ui/Loader";
import PageState from "../components/ui/PageState";
import { Link } from "react-router-dom";

const Home = () => {
  const { data: homeData, isLoading: loading, error, refetch } = useHome();

  const [isFactsSvgVisible, setIsFactsSvgVisible] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    setShowPopup(true);
  }, []);
  
  const factsSectionRef = useRef(null);
  const sectionRef = useGsapHook([loading]);
  const chairmanRef = useGsapHook([loading]);
  const learnSection = useGsapHook([loading]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsFactsSvgVisible(true);
          }
        });
      },
      { threshold: 0.5 },
    );

    if (factsSectionRef.current) {
      observer.observe(factsSectionRef.current);
    }

    return () => {
      if (factsSectionRef.current) {
        observer.unobserve(factsSectionRef.current);
      }
    };
  }, [loading]);

  const pageData = homeData?.data;
  const hero = pageData?.hero;
  const aboutSec = pageData?.whoWeAre;
  const founderSec = pageData?.founder;
  const foundationSec = pageData?.foundation || [];
  const allianceSec = pageData?.alliance || [];
  const videoSec = pageData?.video_section;
  const testimonialSec = pageData?.testimonial || [];
  const newsSec = pageData?.news || [];
  const faqsData = pageData?.faqsData || [];
  const socialData = pageData?.social || [];
  const socialSection = socialData[0] || {};
  const apply = pageData?.apply;
  const campus = pageData?.school_experience || [];

  const heroData = {
    video: {
      src: hero?.video || "",
      type: "video/mp4",
    },

    image: null,

    title: {
      line1: hero?.title || "",
      line2: "",
      highlight: "",
    },

    subtitle: "",

    button: {
      text: "Enroll for Excellence",
      link: hero?.btnlink || "#",
      class: "themebtnOne whiteborderbtn fade-up",
    },

    icon: null,
  };

  // Dynamic section title configuration
  const sectionTitleContent = {
    tag: aboutSec?.section_tagline,
    tagClassName: "text-uppercase",
    title: aboutSec?.section_heading,
  };

  // home about us content
  const homeAbout = {
    description: aboutSec?.brief || "",
    abimg: aboutSec?.images || "",
    alt: aboutSec?.alt || "",

    point: [
      {
        icon: batchIcon,
        text: aboutSec?.point1 || "",
      },
      {
        icon: qualifiedIcon,
        text: aboutSec?.point2 || "",
      },
      {
        icon: developmentIcon,
        text: aboutSec?.point3 || "",
      },
      {
        icon: environmentIcon,
        text: aboutSec?.point4 || "",
      },
    ],
  };

  const founderData = {
    year: founderSec?.section_year || "",
    title: founderSec?.section_title || "",
    subtitle: founderSec?.message_subtitle || "",
    shortBrief: founderSec?.message_sort_brief || "",
    message: founderSec?.message || "",
    image: founderSec?.founder_image || "",
    name: founderSec?.founder_name || "",
    designation: founderSec?.designation || "",
  };

  // learning foundation
  const learningFoundationData = foundationSec.map((item) => ({
    id: item.id,
    number: `${item.order}.`,
    title: item.title,
    description: item.brief,
    image: item.bg_image,
    alt: item.title,
  }));

  // Academic Alliance
  const logos = allianceSec.map((item) => ({
    id: item.id,
    img: item.logo,
    name: item.name,
  }));

  const allianceTitle = {
    tag: allianceSec[0]?.section_tagline || "",
    heading: allianceSec[0]?.section_heading || "",
  };

  const getVideoId = (url) => {
    if (!url) return "";

    if (url.includes("/shorts/")) {
      return url.split("/shorts/")[1].split("?")[0];
    }

    if (url.includes("v=")) {
      return url.split("v=")[1].split("&")[0];
    }

    if (url.includes("youtu.be/")) {
      return url.split("youtu.be/")[1].split("?")[0];
    }

    return "";
  };

  const videoId = getVideoId(videoSec?.video_link);

  const videoData = {
    thumbnail: videoSec?.cover_image || "",
    videoLink: videoSec?.video_link || "",
    videoFile: videoSec?.video_file || "",
  };

  // testimonial
  const testimonialTitle = {
    tag: testimonialSec[0]?.section_tagline || "",
    heading: testimonialSec[0]?.section_heading || "",
  };

  const testimonials = testimonialSec.map((item) => ({
    id: item.id,
    name: item.name,
    coverImage: item.cover_image,
    videoId: getVideoId(item.video_link),
    buttonLink: item.btnlink,
  }));

  // news
  const newsTitle = {
    tag: newsSec[0]?.section_tagline || "",
    heading: newsSec[0]?.section_heading || "",
  };


  const featuredNews = newsSec[0];
  const otherNews = newsSec.slice(1, 3);
  const faqSection = faqsData[0] || {};
  const HomeFaq = faqsData.map((item) => ({
    id: item.id,
    question: item.question,
    answer: item.answer,
  }));

  // instapost
  const instaPosts = socialData.map((item) => ({
    id: item.id,
    img: item.post_image,
    alt: item.section_tagline,
    type: item.post_real_video ? "video" : "image",
    video: item.post_real_video,
    link: item.post_link,
  }));


  const applyData = {
    title: apply?.section_heading || "",
    description: apply?.section_brief || "",
    image: apply?.section_image || "",
    alt: apply?.section_alt || "",
    buttonLink: apply?.section_btnlink || "#",
  };


  const cardGridData =
    campus?.map((item) => ({
      id: item.id,
      image: item.list_image,
      title: item.name,
      description: item.brief,
      link: `/school-experience/${item.slug}`,
    })) || [];

  // latest blogs
  const blogList = Object.entries(newsSec).map(([slug, blog]) => ({
    slug,
    ...blog,
  }));

  const featuredBlog = blogList[0];

  return (
    <>
      <Seo
        title={pageData?.meta_title}
        description={pageData?.meta_desc}
        image={hero?.image_file || ""}
        url={window.location.href}
        type="website"
      />
      <PageState loading={loading} error={error} onRetry={refetch}>
        <Hero data={heroData} className={"d-flex"} />

        <section className="haboutus" ref={sectionRef}>
          <div className="container">
            <div className="row gy-4">
              <div className="col-md-6">
                <div className="about-left-content">
                  <SectionTitle
                    tag={sectionTitleContent.tag}
                    className={sectionTitleContent.tagClassName}
                    boldtitle={sectionTitleContent.title}
                  />
                  <div className="aboutus-content mt-3 ">
                    <ul className="d-flex flex-column gap-2 ps-0">
                      {homeAbout.point.map((list, index) => {
                        return (
                          <li
                            key={index}
                            className="list-unstyled d-flex align-items-center gap-3 text-black about-item fade-up"
                          >
                            <span className="iconbg">
                              {" "}
                              <img src={list.icon} alt="" />
                            </span>
                            <span dangerouslySetInnerHTML={{ __html: list.text }} />
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="abdiscreption">
                  <div className="imgbox">
                    <img
                      src={homeAbout.abimg}
                      alt={sectionTitleContent.title}
                      className="rounded-3 img-fluid w-100"
                    />
                  </div>
                  <div 
                    className="mt-4 fade-up"
                    dangerouslySetInnerHTML={{ __html: homeAbout.description }}
                  />
                </div>
              </div>
            </div>
            <div className="row gy-4 mt-0 mt-lg-5">
              <div className="col-12">
                {/* First Row */}
                <div className="card-grid mb-3">
                  {cardGridData.slice(0, 4).map((card, index) => (
                    <div key={card.id} className="card-grid-item">
                      <Card
                        image={card.image}
                        title={card.title}
                        description={card.description}
                        link={card.link}
                        className={index === 0 ? "featured-card" : ""}
                      />
                    </div>
                  ))}
                </div>

                {/* Second Row */}
                <div className="card-grid d-flex gap-3">
                  {cardGridData.slice(4, 8).map((card) => (
                    <div key={card.id} className="card-grid-item">
                      <Card
                        image={card.image}
                        title={card.title}
                        description={card.description}
                        link={card.link}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="chairman" ref={chairmanRef}>
          <div className="container position-relative">
            <div className="svgdiv position-absolute end-0">
              <IoSchoolSharp className="bgsvg" />
            </div>
            <div className="row">
              <div className="col-md-6">
                <div className="founderimg position-relative">
                  <img
                    src={founderSec?.founder_image}
                    className="w-100 h-100 object-fit-cover img-fluid"
                    alt={founderSec?.founder_name}
                  />

                  <div className="founder-name bg-white position-absolute py-3 px-4 rounded-3">
                    <h5 className="mb-0 fs-6 mb-1" dangerouslySetInnerHTML={{ __html: founderSec?.founder_name }}>
                    </h5>

                    <div className="mb-0" dangerouslySetInnerHTML={{ __html: founderSec?.designation }} />
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <SectionTitle
                  tag={founderSec?.section_year}
                  normaltitle={founderSec?.section_title}
                  boldtitle={founderSec?.message_subtitle}
                  subtitle={founderSec?.message_sort_brief}
                />

                <div
                  className="founderDes fst-italic text-black fade-up"
                  dangerouslySetInnerHTML={{
                    __html: founderSec?.message,
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        <section
          className="learnFoundation position-relative overflow-hidden"
          ref={learnSection}
        >
          <div className="svgbg position-absolute start-0 top-0 text-center w-100 ">
            <IoSchoolSharp className="bgsvg fill-water" />
          </div>
          <div className="container">
            <div>
              <SectionTitle
                tag={"Learning Foundations"}
                normaltitle={"Building Strong Foundations for Early Learning"}
              />
            </div>
            <div className="row mt-5">
              <div className="col-12">
                {learningFoundationData.map((items, index) => (
                  <div
                    key={index}
                    className="lfcontentbx d-flex align-items-center px-4 gap-5"
                  >
                    <div className="numberbx h-100">
                      <h2>{items.number}</h2>
                    </div>
                    <div className="content">
                      <h3 dangerouslySetInnerHTML={{ __html: items.title }} />
                      <p className="mb-0" dangerouslySetInnerHTML={{ __html: items.description }} />
                    </div>
                    <div className="hoverimg">
                      {items.image ? (
                        <img
                          src={items.image}
                          className="w-100 object-fit-cover h-100"
                          alt={items.alt}
                        />
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="affiliationsection">
          <div className="container">
            {/* <div className="row">
              <div className="col-md-12 text-center mb-5">
                <SectionTitle
                  tag={allianceTitle.tag}
                  normaltitle={allianceTitle.heading}
                />
              </div>

              <Slider items={logos} />
            </div> */}
            <div className="videoSection mt-5">
              <div className="row">
                <VideoPlayer
                  thumbnail={videoData.thumbnail}
                  videoId={videoId}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="tesimonialsection">
          <div className="container text-center mb-5">
            <SectionTitle
              tag={testimonialTitle.tag}
              normaltitle={testimonialTitle.heading}
            />
          </div>
          <TestimonialSlider items={testimonials} />
          <div className="text-center mt-5">
            <Button text="View More" href="/testimonial" />
          </div>
        </section>

        <section className="latestNewSection">
          <div className="container">
            <div className="mb-5">
              <SectionTitle
                tag={newsTitle.tag}
                normaltitle={newsTitle.heading}
              />
            </div>
            <div className="row gy-4">
              <div className="col-md-6 pe-lg-5">
                <div className="news-leftside position-relative">
                  <div className="newsimg">
                    <img
                      src={featuredNews?.image}
                      alt={featuredNews?.alt}
                      className="img-fluid w-100 h-100 object-fit-cover"
                    />
                  </div>

                  <Link to={`/blogs/${featuredNews?.slug}`}>
                    <div className="overlay-content position-absolute bottom-0 text-white p-2 p-lg-4">
                      <div className="datepby d-flex gap-1 mb-4">
                        <span>
                          {new Date(featuredNews?.post_date).toLocaleDateString(
                            "en-US",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            },
                          )}
                        </span>{" "}
                        |<span>by {featuredNews?.author}</span>
                      </div>
                      <h3 dangerouslySetInnerHTML={{ __html: featuredNews?.title }} />
                      <p className="text-white mb-0" dangerouslySetInnerHTML={{ __html: featuredNews?.brief }} />
                    </div>
                  </Link>
                </div>
              </div>
              <div className="col-md-6 ps-lg-0 position-relative">
                <div className="row">
                  {otherNews.map((news) => (
                    <div className="col-12 mb-5 " key={news.id}>
                      <div className="news-rightside position-relative d-flex">
                        <div className="newsimg">
                          <img
                            src={news.image}
                            className="img-fluid w-100 h-100 object-fit-cover"
                            alt={news.alt}
                          />
                        </div>

                        <div className="content py-3 p-md-3 d-flex flex-column justify-content-between align-items-start">
                          <div className="mb-3">
                            <div className="datepby d-flex gap-1">
                              <p className="mb-0">
                                {new Date(news.post_date).toLocaleDateString(
                                  "en-US",
                                  {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                  },
                                )}
                              </p>
                            </div>

                            <h5 className="fs-6" dangerouslySetInnerHTML={{ __html: news.title }} />
                            <p className="mb-0" dangerouslySetInnerHTML={{ __html: news.brief }} />
                          </div>

                          <Button
                            href={`/blogs/${news.slug}`}
                            text="Read More"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="hrline position-absolute top-50 start-0"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="faqsection">
          <div className="container">
            <div className="row gy-4">
              <div className="col-md-6">
                <div className="faqtitle w-75">
                  <SectionTitle
                    tag={faqSection.section_tagline}
                    normaltitle={faqSection.section_heaidng}
                  />
                </div>
                <div className="qboxcontent mt-5 w-75 p-3 rounded-3">
                  <h3 dangerouslySetInnerHTML={{ __html: faqSection.section_box_title }} />
                  <p className="mb-3" dangerouslySetInnerHTML={{ __html: faqSection.section_box_brief }} />
                  <Button
                    href={faqSection.section_box_btnlink || "#"}
                    text="Enquire Now"
                  />
                </div>
              </div>

              <div className="col-md-6">
                <Accordion items={HomeFaq} />
              </div>
            </div>
          </div>
        </section>

        <section className="instapostSection">
          <div className="container">
            <div className="sectiontitle text-center mb-5">
              <SectionTitle
                tag={socialSection.section_tagline}
                normaltitle={socialSection.section_heading}
              />
            </div>

            <div className="row gy-4">
              {instaPosts.map((post) => (
                <div className="col-md-3" key={post.id}>
                  <Link to={post.link} target="_blank" rel="noopener noreferrer">
                    <div className="postbx position-relative">
                      <img
                        src={post.img}
                        className="w-100 h-100 object-fit-cover"
                        alt={post.alt}
                      />

                      {post.type === "video" && (
                        <div className="video-play-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center">
                          <div className="play-wrapper">
                            <span className="ripple"></span>
                            <span className="ripple delay-1"></span>
                            <span className="ripple delay-2"></span>

                            <div className="play-btn">
                              <HiPlay className="fs-6" />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </Link>
                </div>
              ))}

              <div className="col-md-12 text-center mt-5">
                <Button
                  text="Show More"
                  href={socialSection.section_btnlink || "#"}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="factsSection" ref={factsSectionRef}>
          <div className="container">
            <div className="row justify-content-center" ref={sectionRef}>
              <div className="col-md-12 text-center">
                <IoSchoolSharp className="display-1 primary-color fill-water" />
              </div>
              <div className="titlemakermain position-relative d-flex justify-content-center text-center mb-5">
                <SectionTitle
                  tag={homeData?.data?.facts?.section_tagline}
                  normaltitle={homeData?.data?.facts?.section_brief}
                />
                <div
                  className={`markerOne ${isFactsSvgVisible ? "animate" : ""}`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="284"
                    height="20"
                    viewBox="0 0 284 20"
                    fill="none"
                  >
                    <path
                      d="M5.50024 11.0065C5.50024 11.0065 88.0891 5.27862 136 5.50663C196.031 5.79232 278 14.5073 278 14.5073"
                      stroke="#BC2E31"
                      strokeOpacity={0.2}
                      strokeWidth={11}
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div
                  className={`markerTwo ${isFactsSvgVisible ? "animate" : ""}`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="93"
                    height="17"
                    viewBox="0 0 93 17"
                    fill="none"
                  >
                    <path
                      d="M4.00098 9.50208C4.00098 9.50208 29.7626 3.7788 44.7074 4.00663C63.4327 4.29209 89.001 13 89.001 13"
                      stroke="#BC2E31"
                      strokeOpacity={0.2}
                      strokeWidth={8}
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
              <div className="col-md-8">
                <Stats facts={homeData?.data?.facts} />
              </div>
            </div>
          </div>
        </section>

        <section className="ctasection position-relative">
          <div className="container">
            <div className="ctaposition position-absolute">
              <CTA data={applyData} />
            </div>
          </div>
        </section>

        {/* Homepage Initial Registration Popup Modal */}

        <Modal
          show={showPopup}
          onHide={() => setShowPopup(false)}
          centered
          size="lg"
          className="home-admission-popup"
        >
          <Modal.Header closeButton className="border-0 p-2 position-absolute top-0 end-0 z-3">
          </Modal.Header>
          <Modal.Body className="p-0 text-center overflow-hidden rounded-4">
            <a
              href="https://tshsdxp.edunexttechnologies.com/mvc/std/DynamicEnquiryForm?id=gm44E2x75eawnpF5K7VGUQ&istrue=true"
              target="_blank"
              rel="noopener noreferrer"
              className="d-block text-decoration-none"
            >
              <img
                src={registrationPopupImg}
                alt="Registration Open"
                className="w-100 h-auto d-block popup-banner-img"
              />
            </a>
          </Modal.Body>
        </Modal>
        
      </PageState>
    </>
  );
};

export default Home;
 