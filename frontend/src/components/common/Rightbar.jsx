import { useState } from "react";

import {
    Search,
} from "lucide-react";

const suggestions = [
    { name: "React", username: "reactjs", avatar: "https://i.pravatar.cc/150?img=11" },
    { name: "GitHub", username: "github", avatar: "https://i.pravatar.cc/150?img=14" },
    { name: "JavaScript", username: "javascript", avatar: "https://i.pravatar.cc/150?img=15" },
];


const Rightbar = () => {
    const [following, setFollowing] = useState([]);

    const toggleFollow = (username) => {
        setFollowing((prev) =>
            prev.includes(username)
                ? prev.filter((item) => item !== username)
                : [...prev, username]
        );
    };
    return (
        <aside className="hidden text-white lg:flex flex-col justify-between max-w-[350px] sticky top-0  max-h-screen shrink-0 px-6 py-4">

            <div>
                {/* Search */}
                <div className="sticky top-0 bg-black pb-4 z-10">
                    <div className="flex items-center gap-3 bg-[#202327] rounded-full px-5 py-3 focus-within:ring-1 focus-within:ring-sky-500">
                        <Search size={19} className="text-gray-500" />
                        <input
                            type="text"
                            placeholder="Search"
                            className="bg-transparent outline-none w-full text-sm"
                        />
                    </div>
                </div>


                {/* Who to Follow */}
                <div className="bg-[#16181c] border border-gray-800  rounded-2xl overflow-hidden">
                    <h2 className="text-xl font-bold p-4">
                        Who to follow
                    </h2>

                    {suggestions.map((person) => (
                        <div
                            key={person.username}
                            className="flex items-center gap-3 px-4 py-4 hover:bg-white/5 transition"
                        >
                            <img
                                src={person.avatar}
                                alt={person.name}
                                className="w-10 h-10 rounded-full"
                            />

                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-sm truncate">
                                    {person.name}
                                </h3>
                                <p className="text-gray-500 text-xs">
                                    @{person.username}
                                </p>
                            </div>

                            <button
                                onClick={() => toggleFollow(person.username)}
                                className={`rounded-full px-4 py-2 text-sm font-bold transition ${following.includes(person.username)
                                    ? "bg-transparent border border-gray-600 text-white"
                                    : "bg-white text-black hover:bg-gray-200"
                                    }`}
                            >
                                {following.includes(person.username) ? "Following" : "Follow"}
                            </button>
                        </div>
                    ))}

                    <button className="text-sky-500 p-4 text-sm hover:bg-white/5 w-full text-left">
                        Show more
                    </button>
                </div>
            </div>


            {/* Footer */}
            <footer className="text-xs text-gray-600 leading-7 px-4">
                About · Terms of Service · Privacy Policy
                <br />
                Cookie Policy · Accessibility · © 2026 X Clone
            </footer>

        </aside>
    )
}

export default Rightbar
