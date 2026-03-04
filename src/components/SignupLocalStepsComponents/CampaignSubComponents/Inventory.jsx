import React, { useState, useRef, useEffect } from "react";
import { Info, XCircle } from "lucide-react";

import Image from 'next/image';
const alerts = [
    {
        id: 1,
        message: "Live Sports and Delivery Time Slots can't both be selected within the same strategy.",
    },
    {
        id: 2,
        message: "Live Sports and Audiences can’t both be selected within the same strategy.",
    },
];
const sportsData = [
    { id: 1, name: "NBA", viewers: "45.5K", games: "3 games in the next 7 days", icon: "🏀" },
    { id: 2, name: "NHL", viewers: "4K", games: "3 games in the next 7 days", icon: "🏒" },
    { id: 3, name: "MLB", viewers: "4.5K", games: "1 game in the next 7 days", icon: "⚾" },
    { id: 4, name: "NCAAB", viewers: "356.4K", games: "98 games in the next 7 days", icon: "🎓" },
    { id: 5, name: "PGA Tour", viewers: "9.7K", games: "6 events in the next 7 days", icon: "⛳" },
    { id: 6, name: "NASCAR", viewers: "59.4K", games: "7 events in the next 7 days", icon: "🏎️" },
    { id: 7, name: "WNBA", viewers: "<1K", games: "Number of games not communicated", icon: "🏀" },
];

const Inventory = ({ setFieldValue, values }) => {
    const [activeTab, setActiveTab] = useState("apps_channels");
    const [searchQuery, setSearchQuery] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState("Tubi");
    const dropdownRef = useRef(null);
    const [brandSelect, setBrandSelect] = useState("")
    const channels = [
        "Tubi",
        "Samsung TV Plus",
        "Plusto TV",
        "Warnos Bros Discovery Network",
        "Plex",
        "Peacoak",
    ];
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const toggleDropdown = () => {
        setIsOpen((prev) => !prev);
    };
    const handleSelectBrand = (channel) => {
        const updatedChannels = values.Inventory.includes(channel)
            ? values.Inventory.filter((c) => c !== channel)
            : [...values.Inventory, channel];
        setFieldValue("Inventory", updatedChannels);
    };

    const handleSelectSport = (sport) => {
        const updatedSports = values.LiveSupport.includes(sport)
            ? values.LiveSupport.filter((s) => s !== sport)
            : [...values.LiveSupport, sport];
        setFieldValue("LiveSupport", updatedSports);
    };

    const handleSelectAll = () => {
        setFieldValue("Inventory", channels);
    };

    const handleReset = () => {
        setFieldValue("Inventory", []);
        setFieldValue("LiveSupport", []);
    };
    const handleSelectCategory = (category) => {
        setSelectedCategory(category);
        setIsOpen(false);
    };
    const filteredChannels = channels.filter((channel) =>
        channel.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const categories = ["Documentary", "Hispanic Focus", "Lifestyle", "Local News", "Food", "Family Friendly", "Comedy", "Movies &amp; TV Shows"];
    return (
        <div className='w-full'>
            <div className="flex items-center border_style">
                <button
                    type="button"
                    onClick={() => setActiveTab("apps_channels")}
                    className={`px-4 py-[10px] w-full rounded-tl-lg rounded-bl-lg text-sm forteen_six_hundred transition-all duration-300 ease-in-out ${activeTab === "apps_channels"
                        ? "!text-white bg-[#00508D]"
                        : "!text-[#344054] bg-transparent hover:bg-gray-50 hover:text-white"
                        }`}
                >
                    Apps & Channels
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab("live_sports")}
                    className={`px-4 py-[10px] w-full rounded-tr-lg rounded-bl-lbr forteen_six_hundred transition-all duration-300 ease-in-out ${activeTab === "live_sports"
                        ? "!text-white bg-[#00508D]"
                        : "!text-[#344054] bg-transparent hover:bg-gray-50 hover:text-white"
                        }`}
                >
                    Live Sports
                </button>
            </div>
            {activeTab === "apps_channels" && (
                <div className="">
                    <div className="mt-[10px]">
                        <div className="flex gap-3 my-4 sm:flex-row flex-col w-full justify-between items-center">
                            <div className="outline-none focus-within:ring-bgBlue focus-within:border-bgBlue border border-borderColor rounded-[9px] flex justify-center items-center px-[9px] cursor-pointer">
                                <Image
                                    src="/img/gray_search.svg"
                                    alt="search"
                                    width={23}
                                    height={23}
                                    className="w-[24px]"
                                />
                                <input
                                    type="text"
                                    placeholder="Search for channels"
                                    className="w-full px-2 py-[10px] outline-none text-[16px] font-normal text-[#6B7280]"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div ref={dropdownRef} className="relative">
                                {/* Button */}
                                <button
                                    type="button"
                                    onClick={toggleDropdown}
                                    className="flex items-center justify-center gap-2 w-[240px] py-[10px] bg-transparent border_style"
                                >
                                    <Image
                                        src="/img/All _ategories.svg"
                                        alt="file upload"
                                        width={23}
                                        height={23}
                                        className="w-[20px]"
                                    />
                                    <p className="forteen_six_hundred !text-[#344054]">
                                        {selectedCategory}
                                    </p>
                                    <Image
                                        src="/img/arrow_down.png"
                                        alt="file upload"
                                        width={23}
                                        height={23}
                                        className={`w-[20px] transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"
                                            }`}
                                    />
                                </button>

                                {/* Dropdown Content */}
                                <div
                                    className={`absolute left-0 mt-2 rounded-lg shadow-md  w-[240px] !z-50 bg-white overflow-auto transition-[max-height] duration-300 ease-in-out ${isOpen ? "max-h-[210px]" : "max-h-0"
                                        }`}
                                    style={{ zIndex: 1000 }}
                                >
                                    <ul className="flex flex-col  ">
                                        {categories.map((option, index) => (
                                            <li
                                                key={index}
                                                onClick={() => handleSelectCategory(option)}
                                                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-gray-700"
                                            >
                                                {option}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center justify-center gap-3">
                            <button
                                type="button"
                                className="bg-transparent border border-borderColor text-[#344054] text-sm font-semibold px-[16px] py-[10px] rounded-lg"
                                onClick={handleSelectAll}
                            >
                                Select all
                            </button>
                            <button
                                type="button"
                                className={`bg-transparent border text-sm font-semibold px-[16px] py-[10px] rounded-lg opacity-${values.Inventory.length > 0 ? "100" : "30"}`}
                            >
                                Selected ({values.Inventory.length})
                            </button>
                        </div>
                    </div>
                    <div className="mt-[32px]">
                        <div className="mt-[32px] max-h-[290px] overflow-y-auto border_style px-3 space-y-2 py-[12px]" style={{ boxShadow: "0 1px 2px 0 rgb(0 0 0 / 0.05)" }}>
                            {filteredChannels.map((channel, index) => (
                                <div
                                    key={index}
                                    onClick={() => handleSelectBrand(channel)}
                                    className={`flex items-center justify-between py-3 cursor-pointer px-[6px] rounded-[8px] ${values.Inventory.includes(channel) ? "bg-[#4859b6] !text-white" : "bg-white"}`}
                                >
                                    <div className="flex items-center space-x-1">
                                        <Image src="/img/tubi.png" alt="channel icon" width={23} height={23} className="size-[32px]" />
                                        <p className={`forteen_four_hundred pl-[11px] ${values.Inventory.includes(channel) ? "!text-white" : "!text-[#000]"}`}>
                                            {channel}
                                        </p>
                                        <Image src="/img/info_gray.png" alt="info" width={23} height={23} className="size-[16px]" />
                                    </div>
                                    <div className="bg-[#F6F7FE] w-[58px] h-[23px] rounded-[37px] flex items-center justify-center">
                                        <p className="text-[10px] font-semibold text-[#00508D]">41.6M</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="w-full flex items-center justify-end mt-[20px]">
                            <button
                                type="button"
                                className="bg-transparent border border-borderColor text-white text-sm font-semibold px-[16px] py-[10px] rounded-lg flex items-center space-x-1"
                                onClick={handleReset}
                            >
                                <span className="forteen_six_hundred !text-[#344054]">Reset</span>
                                <Image src="/img/reset.svg" alt="reset" width={16} height={16} className="size-[15px]" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === "live_sports" && (
                <div className="w-full py-4 bg-white rounded-lg">
                    {/* <div className="space-y-2">
                        {alerts.map((alert) => (
                            <div
                                key={alert.id}
                                className="flex items-center justify-between p-3 rounded-md bg-blue-50 border border-blue-300 text-blue-700 text-sm"
                            >
                                <div className="flex items-center gap-2">
                                    <Info size={16} />
                                    <span>{alert.message}</span>
                                </div>
                                <button
                                    type="button"
                                    className="text-blue-500 hover:underline text-xs">Clear selected items</button>
                            </div>
                        ))}
                    </div> */}

                    <div className="grid grid-cols-2 md:grid-cols-2 gap-4 mt-4">
                        {sportsData.map((sport) => (
                            <div
                                key={sport.id}
                                onClick={() => handleSelectSport(sport.name)}
                                className={`flex items-center cursor-pointer gap-3 p-4 border border-gray-300 rounded-lg shadow-sm transition-all hover:shadow-md ${values.LiveSupport.includes(sport.name) ? "bg-gray-100 !text-white" : "bg-white"}`}
                            >
                                <div className="text-3xl">{sport.icon}</div>
                                <div>
                                    <p className="font-semibold text-gray-800">{sport.name} <span className="text-gray-500 text-sm">{sport.viewers}</span></p>
                                    <p className="text-gray-500 text-xs">{sport.games}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Inventory;