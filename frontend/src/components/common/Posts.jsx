import React from "react";
import Post from "./Post";
import { baseUrl } from "../../constant/url";
import { useQuery } from "@tanstack/react-query";
import { ClipLoader } from "react-spinners";

const Posts = ({ feedType, username, userId, mediaOnly = false }) => {
  let endpoint = "";

  switch (feedType) {
    case "For you":
      endpoint = `${baseUrl}/api/posts/all`;
      break;

    case "Following":
      endpoint = `${baseUrl}/api/posts/following`;
      break;
    
    case "Replies":
        endpoint = `${baseUrl}/api/posts/all`;
        break;

    case "Profile":
      endpoint = `${baseUrl}/api/posts/user/${username}`;
      break;

    case "Likes":
      endpoint = `${baseUrl}/api/posts/likes/${userId}`;
      break;

    default:
      endpoint = "";
  }

  const {
    data: posts = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["posts", feedType, username, userId],
    queryFn: async () => {
      const res = await fetch(endpoint, {
        method: "GET",
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Post fetch unsuccessful");
      }

      return data;
    },
    enabled:
      !!endpoint &&
      (feedType !== "Profile" || !!username) &&
      (feedType !== "Likes" || !!userId),
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <ClipLoader color="#1D9BF0" size={22} />
      </div>
    );
  }

  if (isError) {
    return (
      <p className="p-8 text-center text-sm text-red-400">
        {error.message}
      </p>
    );
  }

  const filteredPosts = mediaOnly
  ? posts.filter((post) => post.img)
  : feedType === "Replies"
  ? posts
      .map((post) => ({
        ...post,
        comments: post.comments?.filter(
          (comment) =>
            String(comment.user?._id || comment.user) === String(userId)
        ),
      }))
      .filter((post) => post.comments?.length > 0)
  : posts;

  if (filteredPosts.length === 0) {
    let emptyMessage = "";

    switch (feedType) {
      case "Profile":
        emptyMessage = "No posts yet.";
        break;

      case "Likes":
        emptyMessage = "No liked posts yet.";
        break;

      case "Following":
        emptyMessage = "No posts from people you follow.";
        break;

      case "For you":
        emptyMessage = "No posts available.";
        break;

      default:
        emptyMessage = "No posts available.";
    }

    return (
      <div className="p-10 text-center text-gray-500">
        {mediaOnly ? "No media available." : emptyMessage}
      </div>
    );
  }

  if (mediaOnly) {
    return (
      <div className="grid grid-cols-2 gap-1 p-1 sm:grid-cols-3">
        {filteredPosts.map((post) => (
          <div
            key={post._id}
            className="aspect-square overflow-hidden bg-gray-900"
          >
            <img
              src={post.img}
              alt="Post media"
              loading="lazy"
              className="h-full w-full object-cover transition duration-300 hover:scale-105"
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      {filteredPosts.map((post) => (
        <Post key={post._id} post={post} />
      ))}
    </div>
  );
};

export default Posts;