import React, { useState } from "react";
import { Nav } from "react-bootstrap";

const Tabs = ({ tabs }) => {

  const [activeTab, setActiveTab] = useState(
    tabs[0]?.id
  );

  const activeContent = tabs.find(
    (tab) => tab.id === activeTab
  );

  return (
    <div className="custom-tabs">

      {/* Tabs */}
      <Nav className="tabs-header">

        {tabs.map((tab) => (

          <Nav.Item key={tab.id}>

            <Nav.Link
              className={
                activeTab === tab.id
                  ? "active"
                  : ""
              }
              onClick={() =>
                setActiveTab(tab.id)
              }
            >
              {tab.title}
            </Nav.Link>

          </Nav.Item>

        ))}

      </Nav>

      {/* Content */}
      <div className="tabs-body mt-4">

        {activeContent?.content}

      </div>

    </div>
  );
};

export default Tabs;
