import React from "react";
import Hero from "../../components/ui/Hero";
import SectionTitle from "../../components/ui/SectionTitle";
import InfrastructureCard from "../../components/ui/InfrastructureCard";
import GrowthSlider from "../../components/ui/GrowthSlider";
import { GoStarFill } from "react-icons/go";
import CampusTestimonial from "../../components/ui/CampusTestimonial";
import useGsapHook from "../../hooks/animationHooks";
import { useParams } from "react-router-dom";
import { useSchoolExperience } from "../../hooks/useSchoolExperience";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";

import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const CampusMain = ({ slug: propSlug }) => {
  const achieveRef = useGsapHook();
  const sectionOne = useGsapHook();
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "school-experience";

  const { data, isLoading, error, refetch } = useSchoolExperience(activeSlug);
  const pageData = data?.data?.campus ? data.data : (data?.campus ? data : (data?.data || getPageData(data, activeSlug)));
  useSyncUrlSlug("campus", pageData, activeSlug);

  const campus = pageData?.campus;
  const infra = pageData?.infra || [];
  const growth = pageData?.growth || [];
  const achievement = pageData?.achievement || [];
  const testimonial = pageData?.testimonial || [];

  return (
    <div>
      <Seo
        title={pageData?.meta_title}
        description={pageData?.meta_desc}

        image={campus?.image_file || ""}
        url={window.location.href}
        type="website"
      />
      <PageState
       loading={isLoading}
       error={error}
       onRetry={refetch}
       >
      <Hero
        data={{
          video: {
            src: campus?.video_file,
            type: "video/mp4",
          },
        }}
        sectionClassName="campusHero py-0 d-block"
      />
      <section className="cmpInspiration" ref={sectionOne}>
        <div className="container">
          <div className="row">
            <div className="col-md-6 position-relative">
              <div className="hatsvg position-absolute">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="295"
                  height="240"
                  viewBox="0 0 295 240"
                  fill="none"
                  className="fill-water"
                >
                  <path
                    d="M147.5 0L0 80L147.5 160L268.182 94.5333V186.667H295V80M53.6364 135.733V189.067L147.5 240L241.364 189.067V135.733L147.5 186.667L53.6364 135.733Z"
                    fill="black"
                    fillOpacity={0.04}
                  />
                </svg>
              </div>
              <div className="contentbx w-75 h-100 d-flex justify-content-start flex-column">
                <SectionTitle
                  tag={campus?.tagline}
                  normaltitle={campus?.where_heading}
                />

                <div className="ranked bg-white p-2 px-3 rounded-pill">
                  <p className="text-black mb-0">
                    <GoStarFill className="star" /> {campus?.where_ranked}
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div
                dangerouslySetInnerHTML={{
                  __html: campus?.where_descriptions,
                }}
              />
            </div>
          </div>
        </div>
      </section>
      <section className="cmpInfrastructure">
        <div className="container">
          <div className="centerTitle mb-5">
            <div className="w-50">
              <SectionTitle
                tag={infra[0]?.section_tagline}
                normaltitle={infra[0]?.section_heading}
              />
            </div>
          </div>

          <div className="row">
            {infra.map((item, index) => (
              <div key={index} className="col-md-6 col-lg-3 mb-4">
                <InfrastructureCard
                  icon={item.icon_image}
                  fadeIcon={item.fadeIcon}
                  hoverImage={item.image}
                  title={item.name}
                  description={item.brief}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="growthslider bg-black">
        <div className="container">
          <div className="mb-5">
            <SectionTitle
              tag={growth[0]?.section_tagline}
              normaltitle={growth[0]?.section_heading}
            />
          </div>
          <GrowthSlider data={growth} />
        </div>
      </section>
      <section
        className="achievementSec position-relative overflow-hidden"
        ref={achieveRef}
      >
        <div className="container">
          <div className="row">
            <div className="col-md-6 position-relative">
              <div className="hatsvg position-absolute">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="209"
                  height="170"
                  viewBox="0 0 209 170"
                  fill="none"
                  className="fill-water"
                >
                  <path
                    d="M104.5 0L0 56.6667L104.5 113.333L190 66.9611V132.222H209V56.6667M38 96.1444V133.922L104.5 170L171 133.922V96.1444L104.5 132.222L38 96.1444Z"
                    fill="white"
                    fillOpacity={0.1}
                  />
                </svg>
              </div>
              <SectionTitle
                tag={achievement[0]?.section_tagline}
                normaltitle={achievement[0]?.section_heading}
              />
            </div>
            <div className="col-md-6">
              <p className="mb-0 slideUp" dangerouslySetInnerHTML={{__html: achievement[0]?.section_brief}}></p>
            </div>
          </div>

          <div className="row position-relative">
            <div className="svgbg position-absolute start-0 top-0 text-center w-100 ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1031"
                height="689"
                viewBox="0 0 1031 689"
                fill="none"
              >
                <path
                  d="M515.5 0L0 280L515.5 560L937.273 330.867V653.333H1031V280M187.455 475.067V661.733L515.5 840L843.545 661.733V475.067L515.5 653.333L187.455 475.067Z"
                  fill="white"
                  fillOpacity={0.08}
                />
              </svg>
            </div>
            <div className="achievement-grid mt-5">
              {achievement.map((item, id) => (
                <div key={item.id} className="achievement-card">
                  <img
                    src={item.image}
                    className="w-100 h-100 object-fit-cover"
                    alt={item.name}
                  />
                  <div className="overlay d-flex align-items-center ">
                    <h5 className="mb-0 fs-6 text-black" dangerouslySetInnerHTML={{ __html: item.name }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="cmpsTestimonial">
        <div className="container position-relative">
          <div className="centerTitle mb-5">
            <SectionTitle
              tag={testimonial[0]?.section_tagline}
              normaltitle={testimonial[0]?.section_heading}
            />
          </div>
          <CampusTestimonial data={testimonial} />
        </div>
      </section>
      </PageState>
    </div>
  );
};

export default CampusMain;
