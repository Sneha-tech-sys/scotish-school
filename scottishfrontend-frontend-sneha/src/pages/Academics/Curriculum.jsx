import { IoSchoolSharp } from "react-icons/io5";
import { academicsMenuItems } from "../../constants/routes";
import PageLayout from "../../components/layout/PageLayout";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";
import { useAcademicsPage } from "../../hooks/useAcademics";
import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";


const Curriculum = ({ slug: propSlug }) => {

  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "curriculum";
  const { data, isLoading, error, refetch } = useAcademicsPage(activeSlug);
  const pageData = getPageData(data, activeSlug);
  useSyncUrlSlug("academics", pageData, activeSlug);
  const classroomData = data?.data?.curriculumClassroom;

  const heroData = {
    title: {
      line1: pageData?.name,
    },
    subtitle: pageData?.banner_brief,
    icon: <IoSchoolSharp className="hathero fill-water" />,
    image: {
      src: pageData?.banner_image,
      alt: pageData?.banner_alt,
    },
  };

  return (
    <div className="currirculum-page">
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
          sidebarTitle={pageData?.title}
          leftSideTitle="Curriculum"
        >
          <div
            dangerouslySetInnerHTML={{
              __html: pageData?.descriptions,
            }}
          />

          <div className="d-flex flex-column gap-3">
            <h3 className="fs-5" dangerouslySetInnerHTML={{ __html: pageData?.journey_title }} />
            <div className="d-flex flex-column gap-3">
              {[
                pageData?.journey_foundational_stage,
                pageData?.journey_preparatory_stage,
                pageData?.journey_middle_and_secondary_stage,
                pageData?.journey_senior_secondary_stage,
              ].map((stage, index) => (
                <div
                  key={index}
                  className="classesbox p-3 rounded-2 font-2"
                  dangerouslySetInnerHTML={{ __html: stage }}
                />
              ))}
            </div>
          </div>

          <div className="bydclassroom mt-5">
            <h3 className="fs-5">Beyond the Classroom</h3>
            <p>
              We strongly believe that true education extends beyond academic
              success.
            </p>

            <div className="row">
              {classroomData?.map((item) => (
                <div key={item.id} className="col-md-6 mb-4">
                  <div className="featurebx bg-light p-3 rounded-2 font-2 h-100 text-center">
                    <img
                      src={item.class_icon}
                      alt={item.class_title}
                      className="mb-2 featureicons"
                    />

                    <h4 className="primary-color fs-6" dangerouslySetInnerHTML={{ __html: item.class_title }} />

                    <p dangerouslySetInnerHTML={{ __html: item.class_brief }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <div
              dangerouslySetInnerHTML={{
                __html: pageData?.assessment_detail,
              }}
            />

            <div
              dangerouslySetInnerHTML={{
                __html: pageData?.why_choose_detail,
              }}
            />
          </div>
          <div
            className="important-note p-3 rounded-2 font-2 mt-5"
            dangerouslySetInnerHTML={{
              __html: pageData?.notes,
            }}
          />
        </PageLayout>
      </PageState>
    </div>
  );
};

export default Curriculum;
