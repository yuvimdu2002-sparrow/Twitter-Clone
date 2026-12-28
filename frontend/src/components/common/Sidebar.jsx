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
import { useQueryClient, useMutation } from '@tanstack/react-query';

const navItems = [
    { label: "Home", icon: HomeIcon, link: "/" },
    { label: "Notifications", icon: Bell, link: "/notification" },
    { label: "Profile", icon: User, link: "/profile/:username" },
];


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
            console.log("Account created Succesfull")
            queryClient.setQueryData( ["authUser"], null)
        }
    });


    const handleLogout = () => {
        toast.promise(
            logout(),
            {
                loading: 'Logging out...',
                success:  <b>Logout successfull</b>,
                error: <b>Logout unsuccessfull</b>,
            }
        )
    }
     return (
        <aside className=" text-white flex justify-between lg:w-[275px] shrink-0 max-h-screen  border-r border-gray-800 sticky top-0 flex-col max-md:pr-5 md:px-5 py-4">

            <nav className="space-y-2">
                <Link to={'/home'} className="inline-block text-4xl font-bold mb-7 md:px-3 mt-2 ">𝕏</Link>
                {navItems.map(({ label, icon: Icon, link }) => (
                    <Link
                        key={label}
                        to={link}
                        className={`flex items-center gap-5 md:px-4 py-3 rounded-full text-lg transition w-full `}>
                        <Icon size={25} strokeWidth={1.8} />
                        <span className='md:block hidden'>{label}</span>
                    </Link>
                ))}
            </nav>

            <button className="md:flex items-center gap-3  md:p-3 hover:bg-white/10 rounded-full transition text-left">
                <img src="https://i.pravatar.cc/150?img=12"
                    className="w-11 h-11 rounded-full md:block hidden"
                    alt="Profile" />
                <div className="flex-1 min-w-0 md:block hidden">
                    <h4 className="font-bold truncate">Yuvaraj</h4>
                    <p className="text-gray-500 text-sm truncate">@yuvaraj</p>
                </div>
                <LogOut className='active:scale-90' onClick={handleLogout} size={25} />
            </button>
        </aside>
    )
}

export default Sidebar
