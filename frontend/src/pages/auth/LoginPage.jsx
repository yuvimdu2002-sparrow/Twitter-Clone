
import { useState } from "react";
import {
  Eye,
  EyeOff,
  ArrowLeft,
  AtSign,
  Mail,
  Lock,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { baseUrl } from "../../constant/url";
import { Oval } from "react-loader-spinner";
import toast from "react-hot-toast";
import X_img from "../../assets/X_img.svg"


const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const queryClient = useQueryClient()

  const { mutateAsync: login, isPending, isError, error } = useMutation({
    mutationFn: async ({ username, password }) => {
      try {
        const res = await fetch(`${baseUrl}/api/auth/login`, {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            username, password
          })
        })
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Something went wrong")
        }
      } catch (error) {
        console.log(error)
        throw error
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["authUser"]
      })

    }
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.promise(
      login(formData),
      {
        loading: 'Logging in...',
        success: <b>Login successfull</b>,
        error: <b>Login unsuccessfull</b>,
      }
    );
    setFormData({
      username: "",
      password: "",
    })

  };

  return (
    <div className="min-h-screen max-h-screen bg-black text-white flex items-center min-w-full justify-center px-4 py-10">

      <div className="w-full max-w-[420px]">
        <div className="text-center mb-10">
          <div className="mb-5 flex justify-center">
            <img src={X_img} className='size-14' alt="xicon" />
          </div>

          <h2 className="text-3xl mt-10 sm:text-4xl font-bold">
            Welcome back ! 
          </h2>

          <p className="text-gray-500 mt-3">
          Continue your conversation.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="relative">
            <AtSign
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="text"
              name="username"
              placeholder="username"
              value={formData.username}
              onChange={handleChange}
              autoComplete="off"
              className="w-full bg-transparent border border-gray-700 rounded-lg py-4 pl-12 pr-4 outline-none focus:border-sky-500 transition"
            />
          </div>

          <div className="relative">
            <Lock
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="off"
              className="w-full bg-transparent border border-gray-700 rounded-lg py-4 pl-12 pr-12 outline-none focus:border-sky-500 transition"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {isError ? <p className="text-[red] text-sm">{error.message}</p> : ""}
          <button
            type="submit"
            className="w-full bg-[#009deb] flex items-center justify-center text-white font-bold py-3 rounded-full transition active:scale-95"
          >
            {isPending ? <Oval
              visible={true}
              height="20"
              width="20"
              color="#fff"
              ariaLabel="oval-loading"
              wrapperStyle={{}}
              wrapperClass="font-bold"
            /> : "Log in"}
          </button>
        </form>

        <p className="text-gray-500 text-center mt-10">
          Don't have an account?
          <Link
            to="/signup"
            className="text-[#009deb] ml-1 hover:underline"
          >
            Sign up
          </Link>
        </p>

      </div>
    </div>
  );
};

export default LoginPage;
