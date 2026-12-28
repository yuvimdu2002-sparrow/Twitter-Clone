
import { useState } from "react";
import { CalendarDays, MapPin, Link as LinkIcon } from "lucide-react";

const userPosts = [
  {
    id: 1,
    content: "Working on my new MERN Stack project. Learning something new every day! 🚀",
    time: "2h",
    likes: 24,
    comments: 5,
  },
  {
    id: 2,
    content: "React makes building reusable UI components so much easier.",
    time: "1d",
    likes: 18,
    comments: 3,
  },
];

export default function Profile() {
  const [activeTab, setActiveTab] = useState("Posts");
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div className="min-h-screen text-white w-full border-x border-gray-800 bg-black text-white">

      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-gray-800 bg-black/90 p-4 backdrop-blur">
        <h1 className="text-xl font-bold">Yuvaraj</h1>
        <p className="text-xs text-gray-500">2 Posts</p>
      </header>

      {/* Cover */}
      <div className="h-44 bg-[linear-gradient(to_right,#1e3a8a,#4338ca,#6b21a8)] sm:h-52" />

      {/* Profile details */}
      <div className="px-4 pb-4">

        <div className="flex items-end justify-between">
          <img
            src="https://i.pravatar.cc/150?img=12"
            alt="Yuvaraj"
            className="-mt-16 h-28 w-28 rounded-full border-4 border-black object-cover"
          />

          <button
            onClick={() => setIsFollowing(!isFollowing)}
            className={`mt-3 rounded-full px-5 py-2 text-sm font-bold transition ${
              isFollowing
                ? "border border-gray-600 bg-black text-white hover:border-red-500 hover:text-red-400"
                : "bg-white text-black hover:bg-gray-200"
            }`}
          >
            {isFollowing ? "Following" : "Follow"}
          </button>
        </div>

        <div className="mt-3">
          <h2 className="text-xl font-bold">Yuvaraj</h2>
          <p className="text-sm text-gray-500">@yuvaraj</p>

          <p className="mt-3 text-sm leading-6 text-gray-200">
            Aspiring MERN Stack Developer | Frontend Developer.
            Passionate about building responsive and user-friendly web applications.
          </p>

          <div className="mt-3 flex flex-wrap gap-3 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <MapPin size={15} /> India
            </span>
            <span className="flex items-center gap-1">
              <LinkIcon size={15} /> portfolio.com
            </span>
            <span className="flex items-center gap-1">
              <CalendarDays size={15} /> Joined December 2026
            </span>
          </div>

          <div className="mt-3 flex gap-5 text-sm">
            <p><strong>120</strong> <span className="text-gray-500">Following</span></p>
            <p><strong>250</strong> <span className="text-gray-500">Followers</span></p>
          </div>
        </div>
      </div>

      {/* Profile tabs */}
      <div className="flex border-b border-gray-800">
        {["Posts", "Replies", "Media", "Likes"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 border-b-4 p-4 text-sm font-semibold ${
              activeTab === tab
                ? "border-blue-500 text-white"
                : "border-transparent text-gray-500 hover:bg-gray-900"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Posts */}
      {activeTab === "Posts" ? (
        userPosts.map((post) => (
          <article
            key={post.id}
            className="border-b border-gray-800 p-4 hover:bg-gray-950"
          >
            <div className="flex gap-3">
              <img
                src="https://i.pravatar.cc/100?img=12"
                alt="Yuvaraj"
                className="h-10 w-10 rounded-full"
              />

              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold">
                  Yuvaraj <span className="font-normal text-gray-500">@yuvaraj · {post.time}</span>
                </p>

                <p className="mt-2 text-sm leading-6 text-gray-200">
                  {post.content}
                </p>

                <div className="mt-4 flex gap-10 text-sm text-gray-500">
                  <span>💬 {post.comments}</span>
                  <span>❤️ {post.likes}</span>
                </div>
              </div>
            </div>
          </article>
        ))
      ) : (
        <p className="p-8 text-center text-sm text-gray-500">
          No {activeTab.toLowerCase()} to show yet.
        </p>
      )}
    </div>
  );
}
