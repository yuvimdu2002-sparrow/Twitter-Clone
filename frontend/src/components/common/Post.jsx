
import React from "react";
import {
  MessageCircle,
  Repeat2,
  Heart,
  Share,
  BarChart2,
  MoreHorizontal,
  BadgeCheck,
} from "lucide-react";

const Post= ({
  post,
  isLiked,
  isReposted,
  onLike,
  onRepost,
}) => {
  return (
    <article className="flex gap-3 border-b border-gray-800 p-4 transition hover:bg-white/[0.015]">

      {/* Avatar */}
      <img
        src={post.avatar}
        alt={post.name}
        className="h-11 w-11 shrink-0 rounded-full object-cover"
      />

      <div className="min-w-0 flex-1">

        {/* User Details */}
        <div className="flex items-center gap-1">

          <span className="cursor-pointer font-bold hover:underline">
            {post.name}
          </span>

          {post.verified && (
            <BadgeCheck
              size={17}
              className="shrink-0 fill-sky-500 text-black"
            />
          )}

          <span className="truncate text-sm text-gray-500">
            @{post.username} · {post.time}
          </span>

          <button className="ml-auto shrink-0 text-gray-500 hover:text-sky-500">
            <MoreHorizontal size={20} />
          </button>

        </div>

        {/* Post Content */}
        <p className="mt-2 whitespace-pre-wrap break-words text-[15px] leading-6">
          {post.content}
        </p>

        {/* Post Image */}
        {post.image && (
          <img
            src={post.image}
            alt="Post attachment"
            className="mt-3 max-h-[400px] w-full rounded-2xl border border-gray-800 object-cover"
          />
        )}

        {/* Post Actions */}
        <div className="mt-4 flex max-w-[430px] items-center justify-between text-gray-500">

          {/* Comment */}
          <button className="flex items-center gap-2 text-sm transition hover:text-sky-500">
            <MessageCircle size={18} />
            <span>{post.comments}</span>
          </button>

          {/* Repost */}
          <button
            onClick={onRepost}
            className={`flex items-center gap-2 text-sm transition ${
              isReposted ? "text-green-500" : "hover:text-green-500"
            }`}
          >
            <Repeat2 size={18} />
            <span>
              {post.reposts + (isReposted ? 1 : 0)}
            </span>
          </button>

          {/* Like */}
          <button
            onClick={onLike}
            className={`flex items-center gap-2 text-sm transition ${
              isLiked ? "text-pink-500" : "hover:text-pink-500"
            }`}
          >
            <Heart
              size={18}
              fill={isLiked ? "currentColor" : "none"}
            />
            <span>
              {post.likes + (isLiked ? 1 : 0)}
            </span>
          </button>

          {/* Views */}
          <button className="transition hover:text-sky-500">
            <BarChart2 size={18} />
          </button>

          {/* Share */}
          <button className="transition hover:text-sky-500">
            <Share size={18} />
          </button>

        </div>
      </div>
    </article>
  );
};

export default Post;
