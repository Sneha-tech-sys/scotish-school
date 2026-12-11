import { academicsMenuItems } from "../../constants/routes";
import PageLayout from "../../components/layout/PageLayout";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";
import { useAcademicsPage } from "../../hooks/useAcademics";
import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";
import { IoSchoolSharp } from "react-icons/io5";
const Faculty = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "faculty";
  const { data, isLoading, error, refetch } = useAcademicsPage(activeSlug);
  const pageData = getPageData(data, activeSlug);
  useSyncUrlSlug("academics", pageData, activeSlug);

  const heroData = {
    title: {
      line1: pageData?.name,
      // highlight: "Faculty",
    },
    subtitle: pageData?.banner_brief,
    icon: <IoSchoolSharp className="hathero fill-water" />,
    image: {
      src: pageData?.banner_image,
      alt: pageData?.banner_alt,
    },
  };

  return (
    <div>
      {/* <Seo
        title={pageData?.meta_title}
        description={pageData?.meta_desc}

        image={pageData?.banner_image || ""}
        url={window.location.href}
        type="website"
      /> */}

     <Seo
        title={pageData?.meta_title}
        description={pageData?.meta_desc}
        image={pageData?.banner_image || pageData?.image || ""}
        url={`${window.location.origin}${window.location.pathname}`}
        type="website"
      />


      <PageState loading={isLoading} error={error} onRetry={refetch}>
        <PageLayout
          heroData={heroData}
          menuItems={academicsMenuItems}
          sidebarTitle="Academics"
          leftSideTitle={pageData?.title}
        >
          {/* <h3 className="fs-5 mb-4 mt-3">Mentors with mission</h3> */}
          <div className="littleSecretsImg mb-3">
            <img
              src={pageData?.image}
              className="w-100 h-100 object-fit-cover"
              alt={pageData?.alt}
            />
          </div>

          <div
            className="mt-3"
            dangerouslySetInnerHTML={{
              __html: pageData?.descriptions,
            }}
          />
          {/* <p>
            At The Scottish High School – Dwarka Expressway, we envision
            bringing together a dynamic team of educators—cherry-picked from the
            best institutions across the region and the country. Our faculty
            will comprise highly qualified, self-motivated, and experienced
            professionals dedicated to guiding every learner towards success.
          </p>
          <p>
            True to the Scottish High philosophy, our teachers will take
            learning beyond the four walls of the classroom by playing multiple
            roles—as mentors, guides, and motivators. By addressing doubts,
            easing anxieties, and instilling confidence, they will inspire
            students to excel in academics as well as co-curricular pursuits,
            fostering a wholesome and holistic learning environment.
          </p>
          <p>
            This future-ready approach will serve as a catalyst in shaping our
            students' personalities—encouraging positive thinking, sharpening
            analytical abilities, and nurturing sound decision-making skills
            that prepare them to lead with confidence in an ever-evolving world.
          </p> */}
        </PageLayout>
      </PageState>
    </div>
  );
};

export default Faculty;
