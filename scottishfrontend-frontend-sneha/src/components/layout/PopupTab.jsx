import React, { useState, useEffect } from 'react'
import { MdOutlineCloseFullscreen } from "react-icons/md";


const PopupTab = ({tabs = [] , isOpen , onClose}) => {
    
    const [activeIndex, setActiveIndex] = useState(0);
    
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);
    
     if (!isOpen) return null;
 

  return (
    <div>
        <div className="popup-overlay">
            <div className="popup-content">
                <div className='ppheader d-flex align-items-center justify-content-between px-3 py-2'>
                    <h5 className='text-white fs-6 mb-0'>School Utility</h5>
                    <button className='closebtnpp' onClick={onClose}><MdOutlineCloseFullscreen /></button>
                </div>

                <div className="popup-tabs">
                    {tabs.map((tab, index)=>(
                        <button key={index} className={`tab-btn ${activeIndex === index ? "active" : ""}`} onClick={()=> setActiveIndex(index) }>
                       {tab.label}     
                        </button>
                    ))}
                </div>

                <div className="pop-body">
                    <iframe src={tabs[activeIndex]?.url} title='popup content' width="100%" height="400px"></iframe>
                </div>
            </div>
        </div>
    </div>
  )
}

export default PopupTab
