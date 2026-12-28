
import React from "react";

const FeedHeader = ({ activeTab, setActiveTab }) => {
  const tabs = ["For you", "Following"];

  return (
    <div className="sticky top-0 z-20 flex border-b border-gray-800 bg-black/90 backdrop-blur-md">

      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className="relative flex-1 py-5 font-semibold text-gray-400 hover:bg-white/5 transition"
        >
          <span className={activeTab === tab ? "text-white" : ""}>
            {tab}
          </span>

          {activeTab === tab && (
            <span className="absolute bottom-3 left-1/2 h-1 w-8 -translate-x-1/2 rounded-full bg-[#009deb]" />
          )}
        </button>
      ))}

    </div>
  );
};

export default FeedHeader;
