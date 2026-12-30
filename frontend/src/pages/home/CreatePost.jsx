
import { useState, useRef } from "react";
import {Image,Smile,X,} from "lucide-react";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import ProfileImg from "../../assets/profile.svg";
import { baseUrl } from "../../constant/url";

const CreatePost = () => {
  const queryClient = useQueryClient();
  const fileInputRef = useRef(null);

  const authUser = queryClient.getQueryData(["authUser"]);

  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image");
      return;
    }
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // Create post mutation
  const { mutate: createPost, isPending } = useMutation({
    mutationFn: async (formData) => {
      try {
        const res = await fetch(`${baseUrl}/api/posts/create`, {

          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to create post");
        }
        return data 
      } catch (error){
        throw error
      }
    },
    onSuccess: (data) => {
      setContent("");
      setImage(null);
      setPreview("");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      queryClient.setQueryData( ["posts"], (oldData)=>{
          return [data, ...oldData]
      } )
    },

    onError: (error) => {
      alert(error.message);
    }
  });

  // Submit post
  const handleSubmit = () => {

    if (!content.trim() && !image) return;

    if (!image) {
      createPost({text: content})
      return
    }

    const reader = new FileReader()
    reader.onload= ()=>{
      createPost({text: content, img: reader.result})
    }
    reader.readAsDataURL(image)
  };

  // Remove selected image
  const removeImage = () => {
    setImage(null);
    setPreview("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="flex gap-3 border-b border-gray-800 p-4">

      {/* Profile Image */}
      <img
        src={authUser?.profileImg || ProfileImg}
        alt="Profile"
        className="h-11 w-11 rounded-full object-cover"
      />

      <div className="min-w-0 flex-1">

        {/* Post Text */}
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What is happening?!"
          rows={3}
          className="w-full resize-none bg-transparent pt-2 text-xl text-white outline-none placeholder:text-gray-500 placeholder:text-base placeholder:font-semibold"
        />

        {/* Image Preview */}
        {preview && (
          <div className="relative mt-3">
            <img
              src={preview}
              alt="Post preview"
              className="max-h-80 w-full rounded-2xl object-cover"
            />

            <button
              type="button"
              onClick={removeImage}
              className="absolute right-2 top-2 rounded-full bg-black/70 p-2 text-white"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {/* Hidden File Input */}
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleImageChange}
          className="hidden"
        />

        {/* Bottom Actions */}
        <div className="mt-3 flex items-center justify-between border-t border-gray-800 pt-3">

          <div className="flex items-center gap-4 text-sky-500">

            <button
              type="button"
              title="Add image"
              onClick={() => fileInputRef.current.click()}
            >
              <Image size={19} className="text-[#009deb]"/>
            </button>

            <button type="button" title="Add emoji">
              <Smile size={19} className="text-[#009deb]" />
            </button>

          </div>

          <button
            onClick={handleSubmit}
            disabled={(!content.trim() && !image) || isPending}
            className="rounded-full bg-[#009deb] px-5 py-[6px] text-sm font-bold text-white transition active:scale-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Posting..." : "Post"}
          </button>

        </div>
      </div>
    </div>
  );
};

export default CreatePost;
