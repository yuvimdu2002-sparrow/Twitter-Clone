
import { useState } from "react";
import {
  Heart,
  UserPlus,
  MessageCircle,
  Repeat2,
  BadgeCheck,
} from "lucide-react";

const notificationData = [
  {
    id: 1,
    type: "like",
    user: "Alex Johnson",
    username: "@alex",
    avatar: "https://i.pravatar.cc/100?img=12",
    message: "liked your post",
    time: "2m",
    verified: true,
    post: "Building modern applications with React and Tailwind CSS!",
  },
  {
    id: 2,
    type: "follow",
    user: "Sarah Williams",
    username: "@sarah",
    avatar: "https://i.pravatar.cc/100?img=47",
    message: "followed you",
    time: "15m",
    verified: false,
  },
  {
    id: 3,
    type: "comment",
    user: "John Smith",
    username: "@john",
    avatar: "https://i.pravatar.cc/100?img=33",
    message: "replied to your post",
    time: "1h",
    verified: false,
    post: "Great work! Keep sharing your development journey.",
  },
  {
    id: 4,
    type: "repost",
    user: "Mike",
    username: "@mike",
    avatar: "https://i.pravatar.cc/100?img=15",
    message: "reposted your post",
    time: "3h",
    verified: true,
    post: "Learning MERN Stack development every day.",
  },
];

const tabs = ["All", "Verified", "Mentions"];

export default function Notifications() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredNotifications = notificationData.filter((item) => {
    if (activeTab === "Verified") return item.verified;
    if (activeTab === "Mentions") return item.type === "comment";
    return true;
  });

  const icons = {
    like: Heart,
    follow: UserPlus,
    comment: MessageCircle,
    repost: Repeat2,
  };

  return (
    <div className="min-h-screen w-full border-x border-gray-800 bg-black text-white">

      <header className="sticky top-0 z-10 border-b border-gray-800 bg-black/90 p-4 backdrop-blur">
        <h1 className="text-xl font-bold">Notifications</h1>
      </header>

      <div className="flex border-b border-gray-800">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 border-b-4 p-4 text-sm font-semibold transition ${
              activeTab === tab
                ? "border-blue-500 text-white"
                : "border-transparent text-gray-500 hover:bg-gray-900"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {filteredNotifications.map((item) => {
        const Icon = icons[item.type];

        return (
          <div
            key={item.id}
            className="flex gap-4 border-b border-gray-800 p-4 transition hover:bg-gray-950"
          >
            <div className="pt-1 text-blue-500">
              <Icon size={22} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <img
                  src={item.avatar}
                  alt={item.user}
                  className="h-10 w-10 rounded-full"
                />

                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-1 text-sm font-bold">
                    {item.user}
                    {item.verified && (
                      <BadgeCheck size={15} className="text-blue-400" />
                    )}
                    <span className="font-normal text-gray-500">
                      {item.username} · {item.time}
                    </span>
                  </p>
                  <p className="text-sm text-gray-400">{item.message}</p>
                </div>
              </div>

              {item.post && (
                <p className="mt-3 rounded-xl border border-gray-800 p-3 text-sm text-gray-400">
                  {item.post}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
