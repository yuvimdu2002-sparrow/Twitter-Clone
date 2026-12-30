import React from 'react'

import {
    Home as HomeIcon,
    LogOut,
    Bell,
    Mail,
    User,

} from "lucide-react";
import { baseUrl } from '../../constant/url';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import ProfileImg from "../../assets/profile.svg"
import X_img from "../../assets/X_img.svg"


function Sidebar() {

    const queryClient = useQueryClient()
    const { mutateAsync: logout } = useMutation({
        mutationFn: async () => {
            try {
                const res = await fetch(`${baseUrl}/api/auth/logout`, {
                    method: "POST",
                    credentials: "include",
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
            queryClient.setQueryData(["authUser"], null)
        }
    });


    const handleLogout = () => {
        toast.promise(
            logout(),
            {
                loading: 'Logging out...',
                success: <b>Logout successfull</b>,
                error: <b>Logout unsuccessfull</b>,
            }
        )
    }

    const authUser = queryClient.getQueryData(["authUser"])

    const navItems = [
        { label: "Profile", icon: User, link: `/profile/${authUser.username}` },
        { label: "Home", icon: HomeIcon, link: "/" },
        { label: "Notifications", icon: Bell, link: "/notification" },
    ];
    return (
        <aside className="overflow-clip text-white flex justify-between shrink-0 h-[100dvh] max-h-[100dvh] border-r border-gray-800 md:sticky top-0 flex-col pl-2 pr-4  md:px-5 py-4">

            <nav className="space-y-10">
                <Link to={'/'} className="inline-block text-4xl font-bold  mt-6">
                    <img src={X_img} className='size-5 md:size-6' alt="xicon" />
                </Link>
                <div className="space-y-8">
                    {navItems.map(({ label, icon: Icon, link }) => (
                        <Link
                            key={label}
                            to={link}
                            className={`flex items-center gap-5 text-lg transition w-full `}>
                            <Icon size={25} strokeWidth={1.8} />
                            <span className='lg:block hidden'>{label}</span>
                        </Link>
                    ))}
                </div>
            </nav>

            <button className="md:flex items-center gap-3  md:p-3  rounded-full transition text-left">
                <Link to={`/profile/${authUser?.username}`}>
                    <img src={authUser?.profileImg || ProfileImg}
                        alt="Profile" className='size-10 lg:block hidden rounded-full' />
                </Link>
                <div className="flex-1 min-w-0 lg:block hidden">
                    <h4 className="font-bold truncate">{authUser?.fullName}</h4>
                    <p className="text-gray-500 text-sm truncate">@{authUser?.username}</p>
                </div>
                <LogOut className='active:scale-90' onClick={handleLogout} size={25} />
            </button>
        </aside>
    )
}

export default Sidebar
