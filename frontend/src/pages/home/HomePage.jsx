
import { useState } from "react";
import CreatePost from "./CreatePost";
import Posts from "../../components/common/Posts";
import FeedHeader from "./FeedHeader";



const HomePage = () => {

  const [activeTab, setActiveTab] = useState("For you");

  return (
    <main className="max-md:max-h-[100dvh] overflow-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none] w-full min-w-0 border-r border-gray-800 bg-black text-white">
      <FeedHeader activeTab={activeTab} setActiveTab={setActiveTab} />
      <CreatePost  />
      <Posts feedType={activeTab}/>
    </main>
  );
};

export default HomePage;
