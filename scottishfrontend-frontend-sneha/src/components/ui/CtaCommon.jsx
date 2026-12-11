import { IoSchoolSharp } from "react-icons/io5";
import Button from "./Button";
import defaultCtaImg from "../../assets/images/corecta.webp";
import useGsapHook from "../../hooks/animationHooks";
import { useCta } from "../../hooks/useCta";

const CtaCommon = ({ className = "" }) => {
  const sectionRef = useGsapHook();

  const { data, isloading, error } = useCta();
  const pageData = data?.data?.ctaAdmission?.[0];

  return (
    <section className={`common_cta_container ${className || ""}`}>
      <div className="container bgcontainer px-0">
        <div className="row g-0 align-items-stretch">
          <div className="col-12 col-lg-6">
            <div className="ctamain-container position-relative z-1 p-3 p-sm-4 p-lg-5">
              <div className="cta-hat cta-hat--top">
                <IoSchoolSharp className="ctahaticon" aria-hidden="true" />
              </div>
              <div className="leftcontent d-flex flex-column gap-2 gap-md-3 align-items-start">
                <h2 className="cta-common-title mb-0" dangerouslySetInnerHTML={{__html: pageData?.title}}></h2>
                <p className="text-black cta-common-desc mb-0" dangerouslySetInnerHTML={{__html: pageData?.brief}}>
                </p>
                <Button text={pageData?.btn_txt} href={pageData?.btn_link} target="_blank"
                rel="noopener noreferrer"/>
              </div>
              <div className="cta-hat cta-hat--bottom">
                <IoSchoolSharp
                  className="ctahaticon icon2"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <div className="rightcontent position-relative overflow-hidden h-100 z-1">
              <div className="side-shape" aria-hidden="true" />
              <div className="ctaimg">
                <img
                  src={pageData?.image}
                  className="w-100 h-100 object-fit-cover"
                  alt={pageData?.alt}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaCommon;
