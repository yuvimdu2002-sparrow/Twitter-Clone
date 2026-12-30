
import React, { useState } from "react";
import {
    Mail,
    Calendar,
    UserRound,
    AtSign,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,

} from "lucide-react";
import { Link } from "react-router-dom";

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { baseUrl } from "../../constant/url";
import toast from "react-hot-toast";
import { Oval } from "react-loader-spinner"
import X_img from "../../assets/X_img.svg"



const SignupPage = () => {

    const queryClient = useQueryClient()

    const [showPassword, setShowPassword] = useState(false);
    const { mutateAsync: signup, isPending, isError, error } = useMutation({
        mutationFn: async ({ email, username, fullName, password }) => {
            try {
                const res = await fetch(`${baseUrl}/api/auth/signup`, {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({
                        email, username, fullName, password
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
            console.log("Account created Succesfull")
            queryClient.invalidateQueries({
                queryKey: ["authUser"]
            })

        }
    });


    const [formData, setFormData] = useState({
        username: "",
        fullName: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        toast.promise(
            signup(formData),
            {
                loading: 'Signing Up...',
                success: <b>Signup successfull</b>,
                error: <b>Signup unsuccessfull</b>,
            }
        );
        setFormData({
            username: "",
            fullName: "",
            email: "",
            password: ""
        });

    };

    return (
        <div className="min-h-screen  bg-black text-white max-lg:gap-10 grid md:grid-cols-2 max-w-[1400px] lg:w-[70%] mx-auto items-center">

            <div className="hidden md:flex py-10 flex-col items-center justify-center">
                <h2 className="text-3xl max-md:hidden font-bold mb-4">
                    Join today.
                </h2>
                <div className="my-10 flex justify-center">
                    <img src={X_img} className='size-34' alt="xicon" />
                </div>


                <p className="text-gray-400 text-lg my-4 tracking-wide">
                    What's happening?
                </p>
                <div className="space-y-4 md:block hidden">
                    <button className="w-full bg-white text-black rounded-full py-3 px-6 font-semibold flex items-center justify-center gap-3 hover:-translate-y-1 transition">
                        <GoogleIcon />
                        Sign up with Google
                    </button>
                </div>
            </div>
            <div>
                <div className="mb-8 md:hidden">
                    <h1 className="text-5xl font-bold">𝕏</h1>
                </div>


                <h2 className="text-3xl md:hidden font-bold mb-8">
                    Join today.
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">

                    <div className="relative">
                        <AtSign
                            size={19}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                        />
                        <input
                            type="text"
                            name="username"
                            placeholder="Username"
                            value={formData.username}
                            onChange={handleChange}
                            autoComplete="off"
                            className="w-full bg-transparent border border-gray-700 rounded-lg py-4 pl-12 pr-12 outline-none focus:border-sky-500 transition"
                        />
                    </div>
                    <div className="relative">
                        <UserRound
                            size={19}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                        />
                        <input
                            type="text"
                            name="fullName"
                            placeholder="Name"
                            value={formData.fullName}
                            onChange={handleChange}
                            autoComplete="off"
                            className="w-full bg-transparent border border-gray-700 rounded-lg py-4 pl-12 pr-12 outline-none focus:border-sky-500 transition"
                        />
                    </div>

                    <div className="relative">
                        <Mail
                            size={19}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email address"
                            value={formData.email}
                            onChange={handleChange}
                            autoComplete="off"
                            className="w-full bg-transparent border border-gray-700 rounded-lg py-4 pl-12 pr-12 outline-none focus:border-sky-500 transition"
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

                    <button
                        type="submit"
                        className="w-full flex items-center justify-center bg-[#009deb] text-white rounded-full py-3 font-bold  transition duration-300 active:scale-95 "
                    >
                        {isPending ? <Oval
                            visible={true}
                            height="20"
                            width="20"
                            color="#fff"
                            ariaLabel="oval-loading"
                            wrapperStyle={{}}
                            wrapperClass="font-bold"
                        /> : "Sign Up"}
                    </button>

                </form>

                <div className="space-y-4 mt-4 max-md:block hidden">
                    <button className="w-full pointer-events-none opacity-50 bg-white text-black rounded-full py-3 px-6 font-semibold flex items-center justify-center gap-3 hover:-translate-y-1 transition">
                        <GoogleIcon />
                        Sign up with Google
                    </button>

                </div>

                {isError && <p className="text-xs text-[#f11515]  mt-4 leading-relaxed">
                    {error.message}
                </p>}

                <div className="mt-6">
                    <h3 className="text-xl  font-bold mb-5">
                        Already have an account?
                    </h3>

                    <Link to={'/login'} className="w-full border flex justify-center items-center gap-2 border-gray-600 text-sky-500 rounded-full py-3 group font-bold hover:bg-sky-500/10 transition">
                        Log in <ArrowRight size={20} className="group-active:translate-x-1 transition" />
                    </Link>
                </div>

            </div>
        </div>
    );
};

const GoogleIcon = () => (
    <svg viewBox="0 0 48 48" className="w-5 h-5">
        <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.7-.4-4H24v7.6h11a9.4 9.4 0 0 1-4.1 6.2v5h6.7c3.9-3.6 6-8.7 6-14.8z" />
        <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.7-5c-1.8 1.2-4.1 2-6.8 2-5.2 0-9.6-3.5-11.2-8.2H5.9v5.2A20 20 0 0 0 24 44z" />
        <path fill="#FBBC05" d="M12.8 28a12 12 0 0 1 0-8v-5.2H5.9a20 20 0 0 0 0 18.4l6.9-5.2z" />
        <path fill="#EA4335" d="M24 11.8c3 0 5.7 1 7.8 3.1l5.8-5.8A19.4 19.4 0 0 0 24 4 20 20 0 0 0 5.9 14.8l6.9 5.2c1.6-4.7 6-8.2 11.2-8.2z" />
    </svg>
);

export default SignupPage;
