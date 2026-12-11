import { useRef } from "react";
import { Link } from "react-router-dom";

const Button = ({ text, onClick, href, target, rel, type = "button", className = "themebtnOne", icon, iconright }) => {
  const btnRef = useRef(null);
  const spanRef = useRef(null);

  const handleMouse = (e) => {
    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    spanRef.current.style.left = x + "px";
    spanRef.current.style.top = y + "px";
  };

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        ref={btnRef}
        className={className}
        onMouseEnter={handleMouse}
        onMouseLeave={handleMouse}
        onClick={onClick}
      >
        {icon && icon}
        {text}
        <span ref={spanRef}></span>
      </a>
    );
  }

  return (
    <button
      ref={btnRef}
      type={type}
      onClick={onClick}
      className={`d-flex justify-content-center ${className}`}
      onMouseEnter={handleMouse}
      onMouseLeave={handleMouse}
    >
      {icon && icon}
      {text}
      <span ref={spanRef}></span>
      <div className="ps-2">{iconright && iconright}</div>
    </button>
  );
};

export default Button;
