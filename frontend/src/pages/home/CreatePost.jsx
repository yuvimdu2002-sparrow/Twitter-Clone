

import { useState } from "react";
import {
  Image,
  Smile,
  Calendar,
  MapPin,
  Globe,
} from "lucide-react";

const CreatePost = ({ onCreatePost }) => {
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    if (!content.trim()) return;

    onCreatePost(content);
    setContent("");
  };

  return (
    <div className="flex gap-3 border-b border-gray-800 p-4">

      <img
        src="https://i.pravatar.cc/150?img=12"
        alt="Profile"
        className="h-11 w-11 rounded-full object-cover"
      />

      <div className="min-w-0 flex-1">

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What is happening?!"
          rows={3}
          className="w-full resize-none bg-transparent pt-2 text-xl text-white outline-none placeholder:text-gray-500"
        />

        <div className="mb-3 flex items-center gap-2 text-sky-500">
          <Globe size={15} />
          <span className="text-xs font-semibold">
            Everyone can reply
          </span>
        </div>

        <div className="flex items-center justify-between border-t border-gray-800 pt-3">

          <div className="flex items-center gap-4 text-sky-500">
            <button type="button" title="Add image">
              <Image size={19} />
            </button>

            <button type="button" title="Add emoji">
              <Smile size={19} />
            </button>

            <button type="button" title="Schedule">
              <Calendar size={19} />
            </button>

            <button type="button" title="Add location">
              <MapPin size={19} />
            </button>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!content.trim()}
            className="rounded-full bg-sky-500 px-6 py-2 font-bold text-white transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Post
          </button>

        </div>
      </div>
    </div>
  );
};

export default CreatePost;

