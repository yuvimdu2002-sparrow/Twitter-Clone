
import React, { useState } from "react";
import {
  MessageCircle,
  Heart,
  Trash2,
  Send,
  X,
} from "lucide-react";

import { ClipLoader } from "react-spinners";
import ProfileImg from "../../assets/profile.svg";
import formatPostDate from "../../utils/formattedDate"

import {
  useQueryClient,
  useMutation,
} from "@tanstack/react-query";

import { baseUrl } from "../../constant/url";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";

const Post = ({ post }) => {

  const queryClient = useQueryClient();

  const authUser = queryClient.getQueryData(["authUser"]);
  const currentUserId = authUser?._id;

  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState("");

  // DELETE POST
  const { mutateAsync: deletePost, isPending: isDeleting } = useMutation({
    mutationFn: async () => {
      const res = await fetch(`${baseUrl}/api/posts/${post._id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      return data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      toast.success("Post deleted successfully");
    },
    onError: (error) => toast.error(error.message),
  });

  // LIKE POST
  const { mutate: likePost, isPending: isLiking } = useMutation({
    mutationFn: async () => {
      const res = await fetch(
        `${baseUrl}/api/posts/like/${post._id}`,
        {
          method: "POST",
          credentials: "include",
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      return data;
    },

    onSuccess: (updatedLikes) => {
      queryClient.setQueryData(["posts"], (oldData) => {
        if (!Array.isArray(oldData)) return oldData;

        return oldData.map((p) =>
          p._id === post._id
            ? { ...p, likes: updatedLikes }
            : p
        );
      });
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  // COMMENT POST
  const { mutate: commentPost, isPending: isCommenting } = useMutation({
    mutationFn: async (text) => {
      const res = await fetch(
        `${baseUrl}/api/posts/comment/${post._id}`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ text }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      return data;
    },

    onSuccess: (data) => {
      setComment("");

      // Refresh posts and get updated comments
      queryClient.invalidateQueries({
        queryKey: ["posts"],
      });

      toast.success("Comment added successfully");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  // HANDLERS
  const handleDelete = () => {
    deletePost();
  };

  const handleLikePost = () => {
    likePost();
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();

    if (!comment.trim()) {
      return toast.error("Please enter a comment");
    }

    commentPost(comment.trim());
  };

  // CHECK USER LIKE
  const isLiked = post.likes?.some(
    (like) => String(like?._id || like) === String(currentUserId)
  );

  // CHECK POST OWNER
  const isOwner =
    String(post.user?._id || post.user) === String(currentUserId);

  return (
    <article className="flex gap-3 border-b border-gray-800 p-4 transition hover:bg-white/[0.015]">

      {/* PROFILE IMAGE */}
      <Link to={`/profile/${post.user?.username}`}>
        <img
          src={post.user?.profileImg || ProfileImg}
          alt={post.user?.username || "User"}
          className="size-10 shrink-0 rounded-full object-cover"
        />
      </Link>


      <div className="min-w-0 flex-1">

        {/* USER DETAILS */}
        <div className="flex items-center gap-2">

          <span className="cursor-pointer truncate font-semibold text-white hover:underline">
            {post.user?.fullName}
          </span>

          <span className="truncate text-sm text-gray-500">
            @{post.user?.username}
          </span>

          <span className="text-gray-600 font-bold">·</span>

          <span
            className="shrink-0 text-sm text-gray-500"
            title={new Date(post.createdAt).toLocaleString()}
          >
            {formatPostDate(post.createdAt)}
          </span>

          {/* DELETE */}
          {isOwner && (
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              title="Delete post"
              className="ml-auto shrink-0 text-gray-500 transition hover:text-red-500 disabled:opacity-50"
            >
              {isDeleting ? (
                <ClipLoader size={16} color="#ef4444" />
              ) : (
                <Trash2 size={18} />
              )}
            </button>
          )}

        </div>

        {/* POST TEXT */}
        {post.text && (
          <p className="mt-2 whitespace-pre-wrap break-words text-[15px] leading-6 text-gray-200">
            {post.text}
          </p>
        )}

        {/* POST IMAGE */}
        {post.img && (
          <img
            src={post.img}
            alt="Post attachment"
            loading="lazy"
            className="mt-3 max-h-[400px] w-full rounded-2xl border border-gray-800 object-cover"
          />
        )}

        {/* POST ACTIONS */}
        <div className="mt-4 flex max-w-[300px] items-center justify-between text-gray-500">

          {/* COMMENTS BUTTON */}
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-2 text-sm transition hover:text-sky-500"
          >
            <MessageCircle size={18} />
            <span>{post.comments?.length || 0}</span>
          </button>

          {/* LIKE BUTTON */}
          <button
            onClick={handleLikePost}
            disabled={isLiking}
            className={`flex items-center gap-2 text-sm transition disabled:opacity-50 ${isLiked ? "text-pink-500" : "hover:text-pink-500"
              }`}
          >
            {isLiking ? (
              <ClipLoader size={16} color="#ec4899" />
            ) : (
              <Heart
                size={18}
                fill={isLiked ? "red" : "none"}
              />
            )}

            <span>{post.likes?.length || 0}</span>
          </button>

        </div>

        {/* COMMENT SECTION */}
        {showComments && (
          <div className="mt-4 border-t border-gray-800 pt-4">

            {/* COMMENT INPUT */}
            <form
              onSubmit={handleCommentSubmit}
              className="flex items-center gap-2"
            >
              <img
                src={authUser?.profileImg || ProfileImg}
                alt="Your profile"
                className="size-8 rounded-full object-cover"
              />

              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Post your reply"
                className="min-w-0 flex-1 rounded-full border border-gray-700 bg-transparent px-4 py-2 text-sm text-white outline-none placeholder:text-gray-500 focus:border-sky-500"
              />

              <button
                type="submit"
                disabled={isCommenting || !comment.trim()}
                className="rounded-full bg-sky-500 p-2 text-white transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isCommenting ? (
                  <ClipLoader size={16} color="#ffffff" />
                ) : (
                  <Send size={16} />
                )}
              </button>
            </form>

            {/* EXISTING COMMENTS */}
            <div className="mt-4 space-y-4">

              {post.comments?.length > 0 ? (
                post.comments.map((item, index) => (
                  <div
                    key={item._id || index}
                    className="flex gap-2"
                  >
                    <img
                      src={item.user?.profileImg || ProfileImg}
                      alt={item.user?.username || "User"}
                      className="size-8 shrink-0 rounded-full object-cover"
                    />

                    <div className="min-w-0 flex-1 rounded-xl bg-gray-900 p-3">

                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">
                          {item.user?.fullName || "User"}
                        </span>

                        <span className="text-xs text-gray-500">
                          @{item.user?.username}
                        </span>
                      </div>

                      <p className="mt-1 break-words text-sm text-gray-300">
                        {item.text}
                      </p>

                    </div>
                  </div>
                ))
              ) : (
                <p className="py-3 text-center text-sm text-gray-500">
                  No comments yet. Be the first to comment!
                </p>
              )}

            </div>

          </div>
        )}

      </div>
    </article>
  );
};

export default Post;