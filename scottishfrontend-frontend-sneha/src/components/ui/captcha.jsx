import React, { useEffect, useState } from "react";
import { TfiReload } from "react-icons/tfi";

const Captcha = ({
  register,
  errors,
  onValidate,
  resetCaptcha,
}) => {
  const [captcha, setCaptcha] = useState("");
  const [userCaptcha, setUserCaptcha] = useState("");

  const generateCaptcha = () => {
    const chars =
      "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789@#%!";

    let newCaptcha = "";

    for (let i = 0; i < 6; i++) {
      newCaptcha += chars.charAt(
        Math.floor(Math.random() * chars.length)
      );
    }

    setCaptcha(newCaptcha);
    setUserCaptcha("");
    onValidate(false);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  useEffect(() => {
    if (resetCaptcha) {
      generateCaptcha();
    }
  }, [resetCaptcha]);

  return (
    <div className="col-md-12">

      <label className="form-label fw-semibold d-flex justify-content-between align-items-center">
        Captcha

        <div className="d-flex align-items-center gap-2">
          <div className="captcha-box">{captcha}</div>

          <button
            type="button"
            className="btn"
            onClick={generateCaptcha}
          >
            <TfiReload />
          </button>
        </div>
      </label>

      <input
        type="text"
        className={`form-control ${
          errors.captcha ? "is-invalid" : ""
        }`}
        placeholder="Enter Captcha"
        value={userCaptcha}
        {...register("captcha", {
          required: "Captcha is required",
          validate: (value) => {
            if (value !== captcha) {
              onValidate(false);
              return "Invalid Captcha";
            }

            onValidate(true);
            return true;
          },
        })}
        onChange={(e) => setUserCaptcha(e.target.value)}
      />

      {errors.captcha && (
        <div className="invalid-feedback">
          {errors.captcha.message}
        </div>
      )}
    </div>
  );
};

export default Captcha;
