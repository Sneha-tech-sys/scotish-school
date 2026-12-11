import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import utilityIcon from "../../assets/icons/utility.svg"
import chatIcon from "../../assets/icons/chat.svg"
import PopupTab from './PopupTab';
import useGsapHook from '../../hooks/animationHooks';

const FloatingElements = () => {

  const [isOpen, setIsOpen] = useState(false);
  const [tabsData, setTabsData] = useState([]);

  const containerRef = useGsapHook();

  const OpenUtilityPopup = () =>{
    setTabsData(
      [
        {
          id: 1,
          label: "Circular",
          url:'https://forms.edunexttechnologies.com/website-service/tshsdxp/circular/'
        },
        
        {
          id: 2,
          label: "Birthday",
          url:'https://forms.edunexttechnologies.com/website-service/tshsdxp/birthday/'
        },
        
        {
          id: 3,
          label: "Calendar",
          url:'https://forms.edunexttechnologies.com/website-service/tshsdxp/calendar/'
        },
        
      ]
    )
    setIsOpen(true);
  }
  
  return (
    <div ref={containerRef}>
      {/* Floating Building Icon */}
      <button className="floating-element floating-building btn float-in-right" onClick={OpenUtilityPopup}>
        <div className="floating-label">Utility</div>
        <div className="floating-icon">
          <img src={utilityIcon} alt="Utility" />
        </div>
      </button>

      {/* Floating Chat Button */}
      <Link 
        to="https://tshsdxp.edunexttechnologies.com/mvc/std/DynamicEnquiryForm?id=gm44E2x75eawnpF5K7VGUQ&istrue=true " 
        target="_blank" 
        rel="noopener noreferrer" 
        className="floating-element floating-chat btn float-in-right"
      >
        <div className="floating-label">Chat</div>
        <div className="floating-icon">
          <img src={chatIcon} alt="Chat" />
        </div>
      </Link>

      <PopupTab isOpen={isOpen} onClose={()=> setIsOpen(false)} tabs={tabsData} />
    </div>
  );
};

export default FloatingElements;
