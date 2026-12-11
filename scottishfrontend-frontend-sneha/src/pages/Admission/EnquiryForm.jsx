import { IoSchoolSharp } from "react-icons/io5";
import React, { useState } from "react";
import PageLayout from "../../components/layout/PageLayout";
import { aboutMenuItems } from "../../constants/routes";
import Overviewbanner from "../../assets/images/overview-banner.webp";
import { useForm } from "react-hook-form";
import Button from "../../components/ui/Button";
import Modal from "../../components/layout/Modal";
import { FaCheckCircle } from "react-icons/fa";
import Seo from "../../components/ui/Seo";
import PageState from "../../components/ui/PageState";
import { useAdmissionPage } from "../../hooks/useAdmissionPage";

const EnquiryForm = () => {
  // const { data, isLoading, error, refetch } = useAdmissionPage("enquiry-form");
  // const pageData = data?.data?.enquiryForm;
  const Hero = {
    image: {
      src: Overviewbanner,
      alt: "Core Management Team",
    },
    title: {
      line1: "Enquiry Form",
    },
    subtitle:
      "Only visionaries tread the rugged mountain trails. Super highways are for the common man. ",
    icon: <IoSchoolSharp className="hathero fill-water" />,
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [isFormSubmit, setIsFormSubmit] = useState(false);

  const onSubmit = (data) => {
    console.log(data);
    setIsFormSubmit(true);
    reset();
    setTimeout(() => {
      setIsFormSubmit(false);
    }, 2000);
  };

  return (
    <div className="career-page pb-5">
      <Seo
        title={pageData?.meta_title}
        description={pageData?.meta_desc}

        image={pageData?.banner_image || ""}
        url={window.location.href}
        type="website"
      />
      {/* <PageState loading={isLoading} error={error} onRetry={refetch}> */}
      <PageLayout
        heroData={Hero}
        menuItems={aboutMenuItems}
        sidebarTitle="About Us"
        leftSideTitle="Enquiry Form"
        leftClassName={"fs-2"}
        leftIconClassName={"fs-2"}
        ctaClassName={"d-none"}
      >
        <div className="career-top-content">
          <p className="w-75">
            At The Scottish High School – Dwarka Expressway, we are building a
            team of passionate educators who inspire and nurture young minds
            every day.
          </p>
          <h2 className="fs-4">Be a part of our team. Be a game-changer.</h2>
          <p className="w-75">
            We are looking for teachers and staff who are committed, creative,
            and dedicated to shaping the learning journeys of students.
          </p>
        </div>

        <div className="career-form mt-4 p-5">
          <h3 className="h5 mb-4">Please fill the information below</h3>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">
                  Name of the Student *
                </label>
                <input
                  type="text"
                  className={`form-control ${errors.studentName ? "is-invalid" : ""}`}
                  placeholder="Enter student name"
                  {...register("studentName", {
                    required: "Student name is required",
                  })}
                />
                {errors.studentName && (
                  <div className="invalid-feedback">
                    {errors.studentName.message}
                  </div>
                )}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">
                  Class to which Admission is sought *
                </label>
                <input
                  type="text"
                  className={`form-control ${errors.classSought ? "is-invalid" : ""}`}
                  placeholder="Enter class"
                  {...register("classSought", {
                    required: "Class is required",
                  })}
                />
                {errors.classSought && (
                  <div className="invalid-feedback">
                    {errors.classSought.message}
                  </div>
                )}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">
                  Date of Birth *
                </label>
                <input
                  type="date"
                  className={`form-control ${errors.dob ? "is-invalid" : ""}`}
                  {...register("dob", {
                    required: "Date of birth is required",
                  })}
                />
                {errors.dob && (
                  <div className="invalid-feedback">{errors.dob.message}</div>
                )}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">
                  Name of Current School / Play School *
                </label>
                <input
                  type="text"
                  className={`form-control ${errors.currentSchool ? "is-invalid" : ""}`}
                  placeholder="Enter school name"
                  {...register("currentSchool", {
                    required: "School name is required",
                  })}
                />
                {errors.currentSchool && (
                  <div className="invalid-feedback">
                    {errors.currentSchool.message}
                  </div>
                )}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">Other</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Specify if applicable"
                  {...register("other")}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">
                  Father's Name *
                </label>
                <input
                  type="text"
                  className={`form-control ${errors.fatherName ? "is-invalid" : ""}`}
                  placeholder="Enter father's name"
                  {...register("fatherName", {
                    required: "Father's name is required",
                  })}
                />
                {errors.fatherName && (
                  <div className="invalid-feedback">
                    {errors.fatherName.message}
                  </div>
                )}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">
                  Father's Mobile *
                </label>
                <input
                  type="tel"
                  className={`form-control ${errors.fatherMobile ? "is-invalid" : ""}`}
                  placeholder="Enter mobile number"
                  {...register("fatherMobile", {
                    required: "Mobile number is required",
                    minLength: {
                      value: 10,
                      message: "Mobile number must be 10 digits",
                    },
                    maxLength: {
                      value: 10,
                      message: "Mobile number must be 10 digits",
                    },
                    pattern: {
                      value: /^[6-9]\d{9}$/,
                      message: "Enter valid mobile number",
                    },
                  })}
                />
                {errors.fatherMobile && (
                  <div className="invalid-feedback">
                    {errors.fatherMobile.message}
                  </div>
                )}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">
                  Father's E-Mail *
                </label>
                <input
                  type="email"
                  className={`form-control ${errors.fatherEmail ? "is-invalid" : ""}`}
                  placeholder="Enter email"
                  {...register("fatherEmail", {
                    required: "Email is required",
                  })}
                />
                {errors.fatherEmail && (
                  <div className="invalid-feedback">
                    {errors.fatherEmail.message}
                  </div>
                )}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">
                  Mother's Name *
                </label>
                <input
                  type="text"
                  className={`form-control ${errors.motherName ? "is-invalid" : ""}`}
                  placeholder="Enter mother's name"
                  {...register("motherName", {
                    required: "Mother's name is required",
                  })}
                />
                {errors.motherName && (
                  <div className="invalid-feedback">
                    {errors.motherName.message}
                  </div>
                )}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">
                  Mother's Mobile *
                </label>
                <input
                  type="tel"
                  className={`form-control ${errors.motherMobile ? "is-invalid" : ""}`}
                  placeholder="Enter mobile number"
                  {...register("motherMobile", {
                    required: "Mobile number is required",
                  })}
                />
                {errors.motherMobile && (
                  <div className="invalid-feedback">
                    {errors.motherMobile.message}
                  </div>
                )}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">
                  Mother's E-Mail *
                </label>
                <input
                  type="email"
                  className={`form-control ${errors.motherEmail ? "is-invalid" : ""}`}
                  placeholder="Enter email"
                  {...register("motherEmail", {
                    required: "Email is required",
                  })}
                />
                {errors.motherEmail && (
                  <div className="invalid-feedback">
                    {errors.motherEmail.message}
                  </div>
                )}
              </div>
            </div>
            <Button
              type="submit"
              text={"Submit"}
              className="themebtnOne w-100 submit-btn mt-3"
            />
          </form>
        </div>
      </PageLayout>
      {/* </PageState> */}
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

export default EnquiryForm;
