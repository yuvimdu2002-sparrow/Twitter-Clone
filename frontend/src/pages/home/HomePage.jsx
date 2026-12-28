
import React, { useState } from "react";

import CreatePost from "./CreatePost";
import Posts from "../../components/common/Posts";
import { dummyPosts } from "../../utils/dummyData";

import FeedHeader from "./FeedHeader";




const HomePage = () => {
  const [posts, setPosts] = useState(dummyPosts);

  const [activeTab, setActiveTab] = useState("For you");

  const [likedPosts, setLikedPosts] = useState([]);

  const [repostedPosts, setRepostedPosts] = useState([]);

  // Create new post
  const handleCreatePost = (content) => {
    const newPost = {
      id: Date.now(),
      name: "Yuvaraj",
      username: "yuvaraj",
      avatar: "https://i.pravatar.cc/150?img=12",
      verified: false,
      time: "now",
      content,
      image: "",
      comments: 0,
      reposts: 0,
      likes: 0,
    };

    setPosts((prevPosts) => [newPost, ...prevPosts]);
  };

  // Like post
  const handleLike = (id) => {
    setLikedPosts((prev) =>
      prev.includes(id)
        ? prev.filter((postId) => postId !== id)
        : [...prev, id]
    );
  };

  // Repost
  const handleRepost = (id) => {
    setRepostedPosts((prev) =>
      prev.includes(id)
        ? prev.filter((postId) => postId !== id)
        : [...prev, id]
    );
  };

  // Feed filtering
  const displayedPosts =
    activeTab === "Following"
      ? posts.filter((post) => post.username === "reactjs")
      : posts;

  return (
    <main className="min-h-screen w-full min-w-0 border-r border-gray-800 bg-black text-white">

      {/* Feed Header */}
      <FeedHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Create Post */}
      <CreatePost onCreatePost={handleCreatePost} />

      {/* Posts */}
      <Posts
        posts={displayedPosts}
        likedPosts={likedPosts}
        repostedPosts={repostedPosts}
        onLike={handleLike}
        onRepost={handleRepost}
      />

    </main>
  );
};

export default HomePage;
