
import { useState } from "react";
import {
  Heart,
  UserPlus,
  Trash2,
  Bell,
  BellOff,
} from "lucide-react";

import { ClipLoader } from "react-spinners";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import {Link} from "react-router-dom"
import { baseUrl } from "../../constant/url";
import ProfileImg from "../../assets/profile.svg";

// Format notification date
const formatDate = (date) => {
  const notificationDate = new Date(date);
  const now = new Date();

  const seconds = Math.floor(
    (now - notificationDate) / 1000
  );

  if (Number.isNaN(seconds) || seconds < 0) return "";

  if (seconds < 60) return "Just now";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d`;

  return notificationDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

export default function Notifications() {
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = useState("All");

  // GET NOTIFICATIONS
  const {
    data: notifications = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      const res = await fetch(`${baseUrl}/api/notifications`, {
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to fetch notifications");
      }

      return data;
    },
  });

  // DELETE ALL NOTIFICATIONS
  const { mutate: deleteNotifications, isPending: isDeleting } = useMutation({
    mutationFn: async () => {
      const res = await fetch(`${baseUrl}/api/notifications`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to delete notifications");
      }

      return data;
    },

    onSuccess: () => {
      queryClient.setQueryData(["notifications"], []);
      toast.success("Notifications deleted successfully");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  // FILTER NOTIFICATIONS
  const filteredNotifications = notifications.filter((item) => {
    if (activeTab === "Likes") return item.type === "Likes";
    if (activeTab === "Followers") return item.type === "follow";
    return true;
  });

  // NOTIFICATION ICONS
  const icons = {
    Likes: Heart,
    follow: UserPlus,
  };

  const messages = {
    Likes: "liked your post",
    follow: "started following you",
  };

  return (
    <div className="max-md:max-h-[100dvh] overflow-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none] w-full border-x border-gray-800 bg-black text-white">

      {/* HEADER */}
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-800 bg-black p-4 ">

        <div>
          <h1 className="text-lg font-semibold">Notifications</h1>
        </div>

        {notifications.length > 0 && (
          <button
            onClick={() => deleteNotifications()}
            disabled={isDeleting}
            title="Delete all notifications"
            className="rounded-full p-2 text-gray-500 transition hover:bg-red-500/10 hover:text-red-500 disabled:opacity-50"
          >
            {isDeleting ? (
              <ClipLoader size={17} color="#ef4444" />
            ) : (
              <Trash2 size={19} />
            )}
          </button>
        )}

      </header>

      {/* FILTER TABS */}
      <div className="flex border-b border-gray-800">

        {["All", "Likes", "Followers"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative flex-1  px-4 pb-5  pt-4 text-sm font-semibold transition`}
          >
            {tab}
            {activeTab === tab && (
              <span className="absolute bottom-2 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-[#009deb]" />
            )}
          </button>
        ))}

      </div>

      {/* LOADING */}
      {isLoading && (
        <div className="flex justify-center py-16">
          <ClipLoader color="#3b82f6" size={30} />
        </div>
      )}

      {/* ERROR */}
      {isError && (
        <div className="p-8 text-center text-sm text-red-400">
          Failed to load notifications. Please try again.
        </div>
      )}

      {/* EMPTY STATE */}
      {!isLoading && !isError && filteredNotifications.length === 0 && (
        <div className="flex flex-col items-center justify-center px-6 py-20 text-center">

          <div className="mb-4 rounded-full bg-gray-900 p-5">
            <BellOff size={32} className="text-gray-500" />
          </div>

          <h2 className="text-lg font-bold text-white">
            No notifications yet
          </h2>

        </div>
      )}

      {/* NOTIFICATION LIST */}
      {!isLoading && !isError && filteredNotifications.map((item) => {

        const Icon = icons[item.type] || Bell;

        const message =
          messages[item.type] || "interacted with you";

        return (
          <div
            key={item._id}
            className={`flex gap-4 border-b border-gray-800 p-4 transition hover:bg-gray-950 ${!item.read ? "bg-blue-500/[0.04]" : ""
              }`}
          >

            {/* NOTIFICATION ICON */}
            <div className="pt-2 text-blue-500">
              <Icon
                size={22}
                fill={item.type === "Likes" ? "red" : "none"}
              />
            </div>

            {/* USER DETAILS */}
            <div className="min-w-0 flex-1">

              <div className="flex items-start gap-3">
                <Link to={`/profile/${item.from?.username}`}>
                  <img
                    src={item.from?.profileImg || ProfileImg}
                    alt={item.from?.username || "User"}
                    className="size-10 shrink-0 rounded-full border border-gray-800 object-cover"
                  />
                </Link>
                <div className="min-w-0 flex-1">

                  <p className="break-words text-sm leading-6">

                    <span className="font-bold text-white">
                      {item.from?.username || "Unknown user"}
                    </span>

                    <span className="ml-1 text-gray-400">
                      {message}
                    </span>

                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    @{item.from?.username || "unknown"} · {formatDate(item.createdAt)}
                  </p>

                </div>

                {/* UNREAD INDICATOR */}
                {!item.read && (
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-blue-500" />
                )}

              </div>

            </div>

          </div>
        );
      })}

    </div>
  );
}
