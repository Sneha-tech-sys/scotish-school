import React, { useState } from "react";
import PageLayout from "../../components/layout/PageLayout";
import { aboutMenuItems } from "../../constants/routes";
import { IoSchoolSharp } from "react-icons/io5";
import { useForm, Controller } from "react-hook-form";
import Button from "../../components/ui/Button";
import Captcha from "../../components/ui/captcha";
import Modal from "../../components/layout/Modal";
import { FaCheckCircle } from "react-icons/fa";
import { useAboutPage } from "../../hooks/useAboutPage";
import PageState from "../../components/ui/PageState";
import Seo from "../../components/ui/Seo";
import { useSubmitCareer } from "../../hooks/useSubmitCareer";

import { useParams } from "react-router-dom";
import { getPageData, useSyncUrlSlug } from "../../utils/getPageData";

const CareerComponent = ({ slug: propSlug }) => {
  const { slug: paramsSlug } = useParams();
  const activeSlug = propSlug || paramsSlug || "career";
  const { data, isLoading, error, refetch } = useAboutPage(activeSlug);
  const pageData = getPageData(data, activeSlug);
  useSyncUrlSlug("about", pageData, activeSlug);

  const Hero = {
    image: {
      src: pageData?.banner_image,
      alt: pageData?.banner_alt,
    },
    title: {
      line1: pageData?.title,
    },
    subtitle: pageData?.brief,
    icon: <IoSchoolSharp className="hathero fill-water" />,
    button: {
      text: "Apply Now",
      link: "#career-form",
      class: "themebtnOne fade-up border-0",
      target: "_self",
      onClick: (e) => {
        e.preventDefault();
        document.getElementById('career-page')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
  };

  const { mutate, isPending } = useSubmitCareer();
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const uploadedFiles = watch("cv");
  const fileName = uploadedFiles?.[0]?.name || "No file chosen";
  const [isFormSubmit, setIsFormSubmit] = useState(false);
  const [resetCaptcha, setResetCaptcha] = useState(false);
  const [isValidate, setIsValidate] = useState(false);

  const onSubmit = async (data) => {
    console.log(data);
    if (!isValidate) return;

    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("phone", data.phone);
    formData.append("position", data.position);
    formData.append("key_skills", data.key_skills);
    formData.append("cv", data.cv[0]);

    mutate(formData, {
      onSuccess: (res) => {
        console.log(res);
        setIsFormSubmit(true);
        reset();
        setResetCaptcha(true);

        setTimeout(() => {
          setIsFormSubmit(false);
        }, 2000);
      },

      onError: (error) => {
        console.log(error);

        if (error.response) {
          console.log("Status:", error.response.status);
          console.log("Data:", error.response.data);
          console.log("Errors:", error.response.data?.errors);
          alert(JSON.stringify(error.response.data));
        }
      },
    });
  };

  return (
    <div className="career-page pb-5" >
      <Seo
        title={pageData?.meta_title}
        description={pageData?.meta_desc}

        image={pageData?.banner_image || ""}
        url={window.location.href}
        type="website"
      />
      <PageState loading={isLoading} error={error} onRetry={refetch}>
        <PageLayout
          heroData={Hero}
          menuItems={aboutMenuItems}
          sidebarTitle="About Us"
          leftSideTitle={pageData?.title}
          leftClassName={"fs-2"}
          leftIconClassName={"fs-2"}
          ctaClassName={"d-none"}
        >
          <div className="career-top-content" id="career-page">
            <div dangerouslySetInnerHTML={{ __html: pageData?.descriptions }} />
          </div>
          <div id="career-form" className="career-form mt-4 p-5">
            <h3 className="h5 mb-4">Please fill the information below</h3>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="name" className="form-label fw-semibold">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Kirti Arora"
                    className={`form-control ${errors.name ? "is-invalid" : ""}`}
                    {...register("name", {
                      required: "Name is required",
                    })}
                  />
                  {errors.name && (
                    <div className="invalid-feedback">
                      {errors.name.message}
                    </div>
                  )}
                </div>
                <div className="col-md-6 mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className={`form-control ${errors.email ? "is-invalid" : ""}`}
                    placeholder="Info.example@gmail.com"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: "Invalid email address",
                      },
                    })}
                  />
                  {errors.email && (
                    <div className="invalid-feedback">
                      {errors.email.message}
                    </div>
                  )}
                </div>
                <div className="col-md-6 mb-3">
                  <label htmlFor="phone" className="form-label fw-semibold">
                    Phone
                  </label>
                  <input
                    type="text"
                    id="phone"
                    placeholder="Enter your phone number"
                    className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                    {...register("phone", {
                      required: "Phone number is required",
                    })}
                  />
                  {errors.phone && (
                    <div className="invalid-feedback">
                      {errors.phone.message}
                    </div>
                  )}
                </div>
                <div className="col-md-6 mb-3">
                  <label htmlFor="position" className="form-label fw-semibold">
                    Post for Apply
                  </label>
                  <input
                    type="text"
                    id="designation"
                    className={`form-control ${errors.position ? "is-invalid" : ""}`}
                    placeholder="Enter the position"
                    {...register("position", {
                      required: "Position is required",
                    })}
                  />
                  {errors.position && (
                    <div className="invalid-feedback">
                      {errors.position.message}
                    </div>
                  )}
                </div>
                <div className="col-md-6 mb-3">
                  <label
                    htmlFor="key_skills"
                    className="form-label fw-semibold"
                  >
                    Key Skills
                  </label>
                  <textarea
                    id="key_skills"
                    className={`form-control ${errors.key_skills ? "is-invalid" : ""}`}
                    placeholder="Enter your message"
                    rows="4"
                    {...register("key_skills", {
                      required: "Please enter at least 5 words",
                      validate: (value) => {
                        const wordCount = value.trim().split(/\s+/).length;
                        return (
                          wordCount == 1 || "Please enter at least 5 words"
                        );
                      },
                    })}
                  />
                  {errors.key_skills && (
                    <div className="invalid-feedback">
                      {errors.key_skills.message}
                    </div>
                  )}
                </div>
                <div className="col-md-6 mb-3">
                  <div className="row">
                    <div className="col-md-12 mb-3">
                      <div className="form-label fw-semibold">
                        Attach your CV:
                      </div>
                      <div className="d-flex align-items-center gap-3">
                        <label htmlFor="cv" className="mb-0 file-upload-btn">
                          Choose File
                        </label>
                        <span className="text-gray">{fileName}</span>
                      </div>
                      <input
                        type="file"
                        id="cv"
                        className="d-none "
                        accept=".pdf,.doc,.docx"
                        {...register("cv", {
                          required: "CV is required",
                        })}
                      />

                      {errors.cv && (
                        <div className="text-danger small mt-2">
                          {errors.cv.message}
                        </div>
                      )}
                    </div>
                    <div className="col-md-12">
                      <Captcha
                        register={register}
                        errors={errors}
                        resetCaptcha={resetCaptcha}
                        onValidate={setIsValidate}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <Button
                type="submit"
                text={"Submit"}
                className="themebtnOne w-100 submit-btn"
              />
            </form>
            <div className="important-note p-3 rounded-2 font-2 mt-5">
              <div
                className="mb-0"
                dangerouslySetInnerHTML={{ __html: pageData?.notes }}
              />
              {/* After filling up this form, you will be contacted via email/ SMS, if
            we have a position that suits your profile. In case you face any
            issue in updating the registration form, please email your profile
            to <span className="primary-color fw-bold">careers@school.com</span> */}
            </div>
          </div>
        </PageLayout>
      </PageState>
      <Modal isOpen={isFormSubmit} onClose={() => setIsFormSubmit(false)}>
        <div className="thankyou-popup">
          <div className="thankyou-card">
            <div className="icon">
              <FaCheckCircle />
            </div>

            <h3>Thank You!</h3>

            <p>Your application has been submitted successfully.</p>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default CareerComponent;
