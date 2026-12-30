import { useQuery } from "@tanstack/react-query"
import { baseUrl } from "../../constant/url";
import useFollow from "../../hooks/useFollow";
import {
    Search,
} from "lucide-react";

import { ClipLoader } from "react-spinners";
import ProfileImg from "../../assets/profile.svg"
import { Link } from "react-router-dom";
import { useState } from "react";

const Rightbar = () => {

    const [showAll, setShowAll] = useState(false)
    const { data: suggestedUser = [], isLoading } = useQuery({
        queryKey: ["suggestedUser"],
        queryFn: async () => {
            try {
                const res = await fetch(`${baseUrl}/api/users/suggested`, {
                    method: "GET",
                    credentials: "include"
                })
                const data = await res.json()
                if (!res.ok) {
                    throw new Error(data.error || "SOmenthing went wrong")
                }
                return data
            } catch (error) {
                throw error
            }
        },
        retry: false
    })

    const { follow, isPending, variables } = useFollow()

    const visibleUser = showAll ? suggestedUser : suggestedUser.slice(0, 4)

    const toggleFollow = (userId) => {
        follow(userId)
    };

    return (
        <aside className={`hidden text-white lg:flex flex-col md:w-[28%] justify-between overflow-auto max-h-screen shrink-0 px-6 py-4  top-0 lg:sticky`}>
            <div>
                {/* Search */}
                <div className="sticky top-0 bg-black pb-4 z-10">
                    <div className="flex items-center gap-3 bg-[#202327] rounded-full px-5 py-3 focus-within:ring-1 focus-within:ring-sky-500">
                        <Search size={19} className="text-gray-500" />
                        <input
                            type="text"
                            placeholder="Search not updated"
                            disabled
                            className="bg-transparent outline-none w-full text-sm"
                        />
                    </div>
                </div>


                {/* Who to Follow */}
                <div className={`${showAll ? "overflow-y-auto max-h-[430px] pr-3" : "overflow-none"}`}>
                    <div className="bg-[#16181c] border border-gray-800  rounded-2xl ">
                        <h2 className="text-xl font-bold p-4">
                            Who to follow
                        </h2>

                        {(!isLoading && suggestedUser.length === 0) &&
                            <div className="p-4 font-semibold">
                                <p>No Suggested User</p>
                            </div>
                        }

                        {visibleUser?.map((person) => (
                            <div
                                key={person._id}
                                className="lg:flex !flex-wrap items-center gap-3 px-4 py-4 hover:bg-white/5 transition"
                            >
                                <Link to={`/profile/${person?.username}`}>
                                    <img
                                        src={person?.profileImg || ProfileImg}
                                        alt={person.name}
                                        className="w-10 h-10 rounded-full"
                                    />

                                </Link >

                                <div className="md:flex-1 min-w-0">
                                    <h3 className="font-bold text-sm truncate">
                                        {person.fullName}
                                    </h3>
                                    <p className="text-gray-500 text-xs">
                                        @{person.username}
                                    </p>
                                </div>

                                <button
                                    onClick={(e) => toggleFollow(person._id)}
                                    className={`rounded-full  min-w-[90px] px-4 py-2 text-sm font-bold transition bg-transparent border border-gray-600 text-white active:scale-90`}>
                                    {isPending && variables === person._id ? <ClipLoader size={16} color="#009deb" /> : "Follow"}
                                </button>
                            </div>
                        ))}

                        <button onClick={() => setShowAll(!showAll)} className="text-sky-500 p-4 text-sm hover:bg-white/5 w-full text-left">
                            {suggestedUser >5 ? "Show less" : "Show More"}
                        </button>
                    </div>
                </div>
            </div>


            {/* Footer */}
            <footer className="text-xs text-gray-600 leading-7 px-4 mt-6">
                About · Terms of Service · Privacy Policy
                <br />
                Cookie Policy · Accessibility · © 2026 X Clone
            </footer>

        </aside>
    )
}

export default Rightbar
