
import React, { useRef, useState } from "react";
import {
  CalendarDays,
  Link as LinkIcon,
  MessageCircle,
  Heart,
  Image as ImageIcon,
  FileText,
  Camera,
  Pencil,
  X,
  UserRound,
  Save,
  ArrowLeft
} from "lucide-react";


import {
  useQuery,
  useQueryClient,
  useMutation,
} from "@tanstack/react-query";

import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { toast } from "react-hot-toast";

import { baseUrl } from "../../constant/url";
import ProfileImg from "../../assets/profile.svg";
import Posts from "../../components/common/Posts";

const Profile = () => {
  const { username } = useParams();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const profileInputRef = useRef(null);
  const coverInputRef = useRef(null);

  const authUser = queryClient.getQueryData(["authUser"]);

  const [activeTab, setActiveTab] = useState("Posts");
  const [showEditModal, setShowEditModal] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    fullName: "",
    email: "",
    bio: "",
    link: "",
    currentPassword: "",
    newPassword: "",
  });

  const {
    data: user,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["UserProfile", username],
    queryFn: async () => {
      const res = await fetch(
        `${baseUrl}/api/users/profile/${username}`,
        { credentials: "include" }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Unable to load profile");
      }

      return data;
    },
    enabled: !!username,
  });

  const isOwnProfile =
    String(authUser?._id) === String(user?._id);

  const followers = Array.isArray(user?.followers)
    ? user.followers
    : [];

  const following = Array.isArray(user?.following)
    ? user.following
    : [];

  const isFollowing = followers.some(
    (follower) =>
      String(follower?._id || follower) === String(authUser?._id)
  );

  const { mutate: followUser, isPending: isFollowingPending } =
    useMutation({
      mutationFn: async () => {
        const res = await fetch(
          `${baseUrl}/api/users/follow/${user._id}`,
          {
            method: "POST",
            credentials: "include",
          }
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Follow action failed");
        }

        return data;
      },
      onSuccess: () => {
        Promise.all(
          queryClient.invalidateQueries({
            queryKey: ["UserProfile", username],
          }),
          queryClient.invalidateQueries({
            queryKey: ["suggestedUser"],
          }))
      },
      onError: (error) => toast.error(error.message),
    });

  const { mutate: updateProfile, isPending: isUpdating } =
    useMutation({
      mutationFn: async (updatedData) => {
        const res = await fetch(`${baseUrl}/api/users/update`, {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedData),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Profile update failed");
        }

        return data;
      },
      onSuccess: (data) => {
        queryClient.setQueryData(["UserProfile", username], data);
        queryClient.setQueryData(["authUser"], data);

        if (data.username && data.username !== username) {
          queryClient.setQueryData(
            ["UserProfile", data.username],
            data
          );
          window.history.replaceState(
            null,
            "",
            `/profile/${data.username}`
          );
        }

        setShowEditModal(false);

        setFormData({
          username: "",
          fullName: "",
          email: "",
          bio: "",
          link: "",
          currentPassword: "",
          newPassword: "",
        });

        toast.success("Profile updated successfully");

        if (data.username && data.username !== username) {
          window.location.href = `/profile/${data.username}`;
        }
      },
      onError: (error) => toast.error(error.message),
    });

  const { mutate: updateImage, isPending: isUpdatingImage } =
    useMutation({
      mutationFn: async ({ field, image }) => {
        const res = await fetch(`${baseUrl}/api/users/update`, {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            [field]: image,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Image update failed");
        }

        return data;
      },
      onSuccess: (data) => {
        queryClient.setQueryData(["UserProfile", username], data);
        queryClient.setQueryData(["authUser"], data);
        queryClient.invalidateQueries({
    queryKey: ["posts", username],
  });
        toast.success("Image updated successfully");
      },
      onError: (error) => toast.error(error.message),
    });

  const openEditModal = () => {
    setFormData({
      username: user.username || "",
      fullName: user.fullName || "",
      email: user.email || "",
      bio: user.bio || "",
      link: user.link || "",
      currentPassword: "",
      newPassword: "",
    });

    setShowEditModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();

    if (!formData.username.trim() || !formData.fullName.trim()) {
      toast.error("Username and full name are required");
      return;
    }

    if (formData.newPassword && !formData.currentPassword) {
      toast.error("Enter your current password");
      return;
    }

    if (formData.currentPassword && !formData.newPassword) {
      toast.error("Enter your new password");
      return;
    }

    if (formData.newPassword && formData.newPassword.length < 6) {
      toast.error("Password must contain at least 6 characters");
      return;
    }

    updateProfile({
      username: formData.username.trim(),
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      bio: formData.bio,
      link: formData.link,
      ...(formData.currentPassword && {
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      }),
    });
  };

  const handleImageChange = (e, field) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5MB");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      updateImage({
        field,
        image: reader.result,
      });

      e.target.value = "";
    };

    reader.onerror = () => {
      toast.error("Unable to read image");
      e.target.value = "";
    };

    reader.readAsDataURL(file);
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen min-w-[50%] items-center justify-center bg-black">
        <ClipLoader color="#1D9BF0" size={30} />
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-red-400">
        {error?.message || "User not found"}
      </div>
    );
  }

  const profileLink = user.link
    ? user.link.startsWith("http")
      ? user.link
      : `https://${user.link}`
    : "";

  const coverImage = user.coverImg || user.covserImg;

  const tabs = [
    { name: "Posts", icon: FileText },
    { name: "Replies", icon: MessageCircle },
    { name: "Media", icon: ImageIcon },
    { name: "Likes", icon: Heart },
  ];

  return (
    <main className="relative max-md:max-h-[100dvh] overflow-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]  w-full border-r border-gray-800 bg-black text-white">

      <header className="sticky flex items-center gap-4 top-0 z-20 border-b border-gray-800 bg-black/85 p-4 backdrop-blur-xl">
        <ArrowLeft size={20} className="cursor-pointer" onClick={() => navigate(-1)} />
        <div>
          <h1 className="md:text-xl font-bold">{user.fullName}</h1>
          <p className="text-xs text-gray-500">@{user.username}</p>
        </div>
      </header>

      <div className="relative h-44 overflow-hidden  sm:h-52">
        {coverImage ? (<img src={coverImage} alt="Cover" className="h-full w-full object-cover" />) : <div className="h-full bg-[linear-gradient(to_right,#1e3a8a,#4338ca,#6b21a8)]" />}

        {isOwnProfile && (
          <>
            <button
              type="button"
              onClick={() => coverInputRef.current?.click()}
              disabled={isUpdatingImage}
              className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-black/70 px-3 py-2 text-sm hover:bg-black disabled:opacity-50"
            >
              <Camera size={17} />
              Edit cover
            </button>

            <input
              ref={coverInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => handleImageChange(e, "coverImg")}
            />
          </>
        )}
      </div>

      <section className="px-4 pb-5">
        <div className="flex items-end justify-between">
          <div className="relative -mt-16 group">
            <img
              src={user.profileImg || ProfileImg}
              alt={user.username}
              className="size-28 rounded-full  bg-gray-900 object-cover"
            />

            {isOwnProfile && (
              <>
                <button
                  type="button"
                  onClick={() => profileInputRef.current?.click()}
                  disabled={isUpdatingImage}
                  className="absolute  bottom-5 right-5"
                >
                  {isUpdatingImage ? (
                    <ClipLoader size={15} color="#ffffff" />
                  ) : (
                    <div className="bg-[#009deb] group-active::opacity-100 group-hover:opacity-100 opacity-0 rounded-full p-[6px]">
                      < Pencil size={14} className="cursor-pointer text-white" />
                    </div>
                  )}
                </button>
                <input
                  ref={profileInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => handleImageChange(e, "profileImg")}
                />
              </>
            )}
          </div>

          {isOwnProfile ? (
            <button
              onClick={openEditModal}
              className="flex items-center gap-2 bg-[#009deb] rounded-full px-4 py-2 text-sm font-bold transition "
            >
              <Pencil size={15} />
              Edit profile
            </button>
          ) : (
            authUser?._id && (
              <button
                onClick={() => followUser()}
                disabled={isFollowingPending}
                className={`rounded-full px-6 py-2.5 text-sm font-bold transition disabled:opacity-50 ${isFollowing
                  ? "bg-[#009deb] text-white"
                  : "bg-[#009deb] text-white"
                  }`}
              >
                {isFollowingPending ? (
                  <ClipLoader size={16} color="#fff" />
                ) : isFollowing ? (
                  "Following"
                ) : (
                  "Follow"
                )}
              </button>
            )
          )}
        </div>

        <div className="mt-3">
          <h2 className="md:text-xl font-bold">{user.fullName}</h2>
          <p className="text-sm text-gray-500">@{user.username}</p>

          {user.bio && (
            <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-200">
              {user.bio}
            </p>
          )}

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-500">
            {user.link && (
              <a
                href={profileLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-sky-400 hover:underline"
              >
                <LinkIcon size={15} />
                {user.link}
              </a>
            )}

            {user.createdAt && (
              <span className="flex items-center gap-1">
                <CalendarDays size={15} />
                Joined{" "}
                {new Date(user.createdAt).toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </span>
            )}
          </div>

          <div className="mt-4 flex gap-5 text-sm">
            <p>
              <strong>{following.length}</strong>{" "}
              <span className="text-gray-500">Following</span>
            </p>

            <p>
              <strong>{followers.length}</strong>{" "}
              <span className="text-gray-500">Followers</span>
            </p>
          </div>
        </div>
      </section>

      <div className="flex border-b border-gray-800">
        {tabs.map(({ name, icon: Icon }) => (
          <button
            key={name}
            onClick={() => setActiveTab(name)}
            className={`relative flex flex-1 items-center justify-center gap-1.5 px-2 pt-4 pb-6 text-sm font-semibold transition hover:bg-white/[0.04] ${activeTab === name ? "text-white" : "text-gray-500"
              }`}
          >
            <Icon size={16} />
            <span className="max-md:hidden">
              {name}
            </span>

            {activeTab === name && (
              <span className="absolute bottom-3 h-1 w-12 rounded-full bg-[#009deb]" />
            )}
          </button>
        ))}
      </div>
      <div className="mb-10">
        {activeTab === "Posts" && (
          <Posts feedType="Profile" username={username} />
        )}

        {activeTab === "Media" && (
          <Posts feedType="Profile" username={username} mediaOnly />
        )}

        {activeTab === "Likes" && (
          <Posts feedType="Likes" userId={user._id} />
        )}

        {activeTab === "Replies" && (
          <Posts
            feedType="Replies"
            userId={user?._id}
          />
        )}
      </div>



      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">

          <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-gray-800 bg-[#080808] shadow-[0_0_60px_rgba(0,0,0,0.7)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

            <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-sky-500 via-blue-500 to-purple-600" />

            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-800 bg-[#080808]/95 px-6 py-5 backdrop-blur-xl">

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10">
                  <UserRound size={20} className="text-sky-400" />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-white">
                    Edit Profile
                  </h2>
                  <p className="text-xs text-gray-500">
                    Update your personal information
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="rounded-full border border-gray-800 bg-gray-900 p-2 text-gray-400 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
              >
                <X size={18} />
              </button>

            </div>

            <form onSubmit={handleProfileSubmit} className="space-y-7 p-6">

              {/* Personal Information */}

              <section className="space-y-4">

                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Personal Information
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Manage your account details and public profile.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-xs font-medium text-gray-400">
                      Username
                    </label>
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter username"
                      className="w-full rounded-xl border border-gray-800 bg-[#111] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 hover:border-gray-700 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/10"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-medium text-gray-400">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter full name"
                      className="w-full rounded-xl border border-gray-800 bg-[#111] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 hover:border-gray-700 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/10"
                    />
                  </div>

                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-gray-400">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter email address"
                    className="w-full rounded-xl border border-gray-800 bg-[#111] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 hover:border-gray-700 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-gray-400">
                    Bio
                  </label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="Tell people about yourself..."
                    className="w-full resize-none rounded-xl border border-gray-800 bg-[#111] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 hover:border-gray-700 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/10"
                  />
                  <p className="mt-1.5 text-right text-xs text-gray-600">
                    Share something about yourself
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-gray-400">
                    Website
                  </label>
                  <input
                    type="text"
                    name="link"
                    value={formData.link}
                    onChange={handleInputChange}
                    placeholder="https://example.com"
                    className="w-full rounded-xl border border-gray-800 bg-[#111] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 hover:border-gray-700 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/10"
                  />
                </div>

              </section>

              {/* Security */}

              <section className="space-y-4 border-t border-gray-800 pt-6">

                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/10">
                    <UserRound size={17} className="text-purple-400" />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Security
                    </h3>
                    <p className="text-xs text-gray-500">
                      Change your account password
                    </p>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-gray-400">
                    Current Password
                  </label>
                  <input
                    type="password"
                    name="currentPassword"
                    value={formData.currentPassword}
                    onChange={handleInputChange}
                    autoComplete="current-password"
                    placeholder="Enter current password"
                    className="w-full rounded-xl border border-gray-800 bg-[#111] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 hover:border-gray-700 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-gray-400">
                    New Password
                  </label>
                  <input
                    type="password"
                    name="newPassword"
                    value={formData.newPassword}
                    onChange={handleInputChange}
                    autoComplete="new-password"
                    placeholder="Enter new password"
                    className="w-full rounded-xl border border-gray-800 bg-[#111] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 hover:border-gray-700 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/10"
                  />
                </div>

              </section>

              {/* Actions */}

              <div className="flex flex-col-reverse gap-3 border-t border-gray-800 pt-5 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  disabled={isUpdating}
                  className="rounded-full border border-gray-700 px-6 py-2.5 text-sm font-semibold text-gray-300 transition hover:bg-gray-900 hover:text-white disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isUpdating}
                  className="flex items-center justify-center gap-2 rounded-full hover:bg-sky-500 px-6 py-2.5 text-sm font-bold text-white transition bg-[#009deb] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isUpdating ? (
                    <ClipLoader size={15} color="#000000" />
                  ) : (
                    <Save size={16} />
                  )}

                  {isUpdating ? "Saving..." : "Save Changes"}
                </button>

              </div>

            </form>

          </div>
        </div>
      )}

    </main>
  );
};

export default Profile;
