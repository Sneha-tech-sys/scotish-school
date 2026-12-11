import ctabanner from "../../assets/images/hoverimg.jpg"
import Button from "./Button";

const CTA = ({data}) => {
  return (
    <div className="cta">
      <div className="cta-container">
        
        {/* Left Image */}
        <div className="cta-image">
          <img src={data?.image} alt={data?.alt} />
        </div>

        {/* Right Content */}
        <div className="cta-content">
          <h2 dangerouslySetInnerHTML={{ __html: data?.title }} />
          <p dangerouslySetInnerHTML={{ __html: data?.description }} />
         <div className="mt-2">
             <Button href={data?.buttonLink} target="_blank"
                rel="noopener noreferrer" text={"Apply Now"} className="themebtnOne whiteborderbtn cta-btn text-capitalize" />
         </div>
        </div>

      </div>
    </div>
  );
};

export default CTA;
