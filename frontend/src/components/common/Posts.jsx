
import React from "react";
import Post from "./Post";

const Posts = ({
  posts,
  likedPosts,
  repostedPosts,
  onLike,
  onRepost,
}) => {
  if (posts.length === 0) {
    return (
      <div className="p-10 text-center text-gray-500">
        No posts available.
      </div>
    );
  }

  return (
    <div>
      {posts.map((post) => (
        <Post
          key={post.id}
          post={post}
          isLiked={likedPosts.includes(post.id)}
          isReposted={repostedPosts.includes(post.id)}
          onLike={() => onLike(post.id)}
          onRepost={() => onRepost(post.id)}
        />
      ))}
    </div>
  );
};

export default Posts;
