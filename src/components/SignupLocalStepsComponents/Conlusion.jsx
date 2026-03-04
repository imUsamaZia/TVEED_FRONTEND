import { useState, useEffect, useRef } from "react";
import Image from 'next/image';
import BannerHeading from '../CommonComponents/BannerHeading';
import { CalendarIcon } from "@heroicons/react/24/outline";
import { ChevronUpIcon, ChevronDownIcon } from "@heroicons/react/24/solid";
const Conlusion = ({ onCancel }) => {
    const [openDropdown, setOpenDropdown] = useState(null);
    const [selectedOptions, setSelectedOptions] = useState({
        Spend: "Spend",
        Households: "Households",
        Impressions: "Impressions",
        CPM: "CPM",
        Date: "Dec 13, 2024",
    });
    const dropdownRefs = useRef({});
    const dropdownData = {
        Spend: ["Option 1", "Option 2", "Option 3"],
        Households: ["Option A", "Option B", "Option C"],
        Impressions: ["Data X", "Data Y", "Data Z"],
        CPM: ["Value 1", "Value 2", "Value 3"],
        Date: ["Dec 13, 2024", "Dec 14, 2024", "Dec 15, 2024"],
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            const isClickInsideAnyDropdown = Object.values(dropdownRefs.current).some(
                (ref) => ref && ref.contains(event.target)
            );

            if (!isClickInsideAnyDropdown) {
                setOpenDropdown(null);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleOptionClick = (item, option) => {
        setSelectedOptions((prev) => ({
            ...prev,
            [item]: option,
        }));
        setOpenDropdown(null);
    };


    return (
        <>
            <div className="w-full mx-auto flex items-center justify-center flex-col mt-6 max-w-[980px]">
                {/* <BannerHeading onCancel={onCancel} headeing="Campaign" text="Create campaigns and deliver your ads across channels." /> */}
                {/* My First CTV Campaign */}
                <div className="w-full flex items-center bg-white rounded-[10px] justify-center  flex-col" style={{ boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)" }}>
                    <div className="w-full mx-auto  mb-[20px] flex items-center sm:px-[34px] px-[16px] py-[16px] justify-center flex-col gap-4 sm:gap-[32px]"  >
                        {/* Campaign Details */}
                        <div className="flex items-center w-full justify-center gap-5 rounded-lg ">
                            <div className="flex items-center space-x-4">
                                {/* Campaign Image */}
                                <Image
                                    src="/img/Container2.png"
                                    alt="Check"
                                    width={16}
                                    height={16}
                                    className="sm:w-[149px] w-[98px] sm:h-[95px] h-[66px]"
                                />
                            </div>
                            <div className="w-full flex items-start justify-between flex-col gap-[13px]">
                                <div className="w-full flex items-center justify-between mb-[-13px]">
                                    <div className='flex items-center gap-4'>
                                        <h3 className="sm:text-base text-[12px] font-semibold text-headingColor">My First CTV Campaign</h3>
                                        <button className="sm:text-xs text-[9px] font-semibold text-textBlue bg-transparent outline-none border border-bgFocusBlue sm:px-[11px] sm:py-[2px] px-[5px] py-[2px] rounded-[15px]">Draft</button>
                                    </div>

                                    <button className="text-sm sm:block hidden font-semibold bg-textBlue  py-[10px] px-[16px] text-white rounded-lg " style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}>
                                        Edit campaign
                                    </button>

                                </div>
                                <p className="text-sm  text-[#64748B]">  <span className="font-semibold">$500</span> Daily budget</p>
                                <div className="sm:flex hidden w-full items-center space-x-2 text-gray-500">
                                    <CalendarIcon className="size-[20px]" />
                                    <span className="text-sm text-[#64748B]">Dec 18, 2024</span>
                                    <Image
                                        src="/img/right_arrow.png"
                                        alt="Check"
                                        width={16}
                                        height={16}
                                        className="size-[14px]"
                                    />
                                    <CalendarIcon className="size-[20px]" />
                                    <span className="text-sm text-[#64748B]">Dec 25, 2024</span>
                                </div>
                            </div>
                        </div>

                        <div className="sm:hidden flex w-full items-center space-x-2 text-gray-500">
                            <CalendarIcon className="size-[20px]" />
                            <span className="text-sm text-[#64748B]">Dec 18, 2024</span>
                            <Image
                                src="/img/right_arrow.png"
                                alt="Check"
                                width={16}
                                height={16}
                                className="size-[14px]"
                            />
                            <CalendarIcon className="size-[20px]" />
                            <span className="text-sm text-[#64748B]">Dec 25, 2024</span>
                        </div>
                        <div className="w-full">
                            <button className="text-sm sm:hidden block font-semibold bg-textBlue  py-[10px] px-[16px] text-white rounded-lg " style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}>
                                Edit campaign
                            </button>
                        </div>
                    </div>
                </div>

                {/* dropdown */}
                <div className="w-full flex items-center mt-[22px] rounded-[10px] justify-center  flex-col" >
                    <div className="w-full mx-auto flex items-center  py-[10px] justify-center flex-col gap-[32px]"  >
                        {/* Campaign Details */}
                        <div className="w-full">
                            {/* Top Navigation Tabs */}
                            <div className="flex items-center flex_col_row sm:gap-0 gap-4 sm:justify-between justify-center">
                                {/* option  Dropdown Tabs */}
                                <div
                                    className="flex  border p-[2px] border-borderColor bg-white rounded-[8px]"
                                    style={{ boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)" }}
                                >
                                    {["Spend", "Households", "Impressions", "CPM"].map((item, index) => (
                                        <div
                                            className={`relative ${index !== 0 ? "border-l border-borderColor" : ""}`}
                                            key={item}
                                            ref={(el) => (dropdownRefs.current[item] = el)}
                                        >
                                            {/* Dropdown Button */}
                                            <button
                                                className={`flex sm:text-base text-[9px] duration-300 ease-in-out transition-all  sm:py-[10px] py-[5px]  sm:px-[16px] px-[7px] items-center gap-1  font-semibold text-headingColor ${openDropdown === item
                                                    ? "bg-bgBlue text-white"
                                                    : "bg-white text-gray-600 hover:text-gray-800"
                                                    }`}
                                                onClick={() =>
                                                    setOpenDropdown((prev) => (prev === item ? null : item))
                                                }
                                            >
                                                {selectedOptions[item]}

                                                {openDropdown === item ? (
                                                    <ChevronUpIcon className=" sm:size-[16px] size-[12px] font-semibold sm:mt-[2px] mt-0 text-white  " />
                                                ) : (
                                                    <ChevronDownIcon className="  sm:size-[16px] size-[12px] font-semibold sm:mt-[2px] mt-0 text-headingColor " />
                                                )}
                                            </button>

                                            {/* Dropdown Menu */}
                                            {openDropdown === item && (
                                                <div className="absolute mt-2 sm:w-40 w-[90px] bg-white border border-gray-200 shadow-lg rounded-md z-10">
                                                    {[
                                                        selectedOptions[item],
                                                        ...dropdownData[item].filter(
                                                            (option) => option !== selectedOptions[item]
                                                        ),
                                                    ].map((option, index) => (
                                                        <div
                                                            key={index}
                                                            className="sm:px-4 px-[8px] py-2 hover:bg-gray-100 sm:text-sm text-[10px] cursor-pointer"
                                                            onClick={() => handleOptionClick(item, option)}
                                                        >
                                                            {option}
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* Date Dropdown */}
                                <div
                                    className="relative border  border-borderColor rounded-lg bg-white"
                                    ref={(el) => (dropdownRefs.current["Date"] = el)}
                                    style={{ boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)" }}
                                >
                                    <button
                                        className={`flex sm:py-[10px] py-[5px]  sm:px-[16px] px-[7px] rounded-md items-center gap-1 sm:text-base text-[9px] ${openDropdown === "Date"
                                            ? "bg-bgBlue text-white"
                                            : "bg-white text-gray-600 hover:text-gray-800"
                                            }`}
                                        onClick={() =>
                                            setOpenDropdown((prev) => (prev === "Date" ? null : "Date"))
                                        }
                                    >
                                        {selectedOptions.Date}
                                        {openDropdown === "Date" ? (
                                            <ChevronUpIcon className=" sm:size-[16px] size-[12px] font-semibold sm:mt-[2px] mt-0 text-white  " />
                                        ) : (
                                            <ChevronDownIcon className="  sm:size-[16px] size-[12px] font-semibold sm:mt-[2px] mt-0 text-headingColor " />
                                        )}
                                    </button>

                                    {/* Dropdown Menu */}
                                    {openDropdown === "Date" && (
                                        <div className="absolute right-0 mt-2 sm:w-40 w-[100px] bg-white border border-gray-200 shadow-lg rounded-md z-10">
                                            {[
                                                selectedOptions.Date,
                                                ...dropdownData.Date.filter(
                                                    (date) => date !== selectedOptions.Date
                                                ),
                                            ].map((date, index) => (
                                                <div
                                                    key={index}
                                                    className="sm:px-4 px-[8px] py-2 hover:bg-gray-100 sm:text-sm text-[10px] cursor-pointer"
                                                    onClick={() => handleOptionClick("Date", date)}
                                                >
                                                    {date}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Reporting is only available when your campaign is launched */}
                <div className="w-full flex items-center  bg-white  rounded-[10px] justify-center  flex-col" style={{ boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)" }}>
                    <div className="w-full mx-auto  flex items-center sm:px-[34px] p-[12px] sm:py-[34px] justify-center flex-col gap-[32px]"  >
                        {/* Campaign Details */}
                        <div className="w-full">

                            {/* Main Content Section */}
                            <div className=" flex flex-col items-center text-center">
                                {/* Icon */}
                                <Image
                                    src="/img/Reporting.png"
                                    alt="Check"
                                    width={16}
                                    height={16}
                                    className={`size-[35px]  `}
                                />

                                {/* Heading */}
                                <h3 className="text-sm font-medium text-headingColor mb-6 mt-[13px]">
                                    Reporting is only available when your <br /> campaign is launched
                                </h3>

                                {/* Information Box */}
                                <div className="w-full flex-col items-center justify-start ">
                                    <div className="border w-full justify-center rounded-lg bg-[#EFF1FB] px-4 py-[13px] flex items-center space-x-4 mt-2" style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}>
                                        {/* Icon Section */}
                                        <div className="flex items-center gap-2 ">
                                            <Image
                                                src="/img/blue_info.png"
                                                alt="Check"
                                                width={16}
                                                height={16}
                                                className="size-[15px] sm:block hidden"
                                            />

                                            {/* Text Content */}
                                            <div className="flex-1">
                                                <p className="text-[16px] font-normal text-bgBlue">Reports can take upto 2 hours to process data once the campaign is launched</p>

                                            </div>

                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* tab system */}

                <div className="w-full flex items-center bg-white mt-[29px] mb-[10px] rounded-[10px] justify-center  flex-col" style={{ boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)" }}>
                    <div className="w-full mx-auto flex items-center sm:pr-[34px] sm:pl-[14px] px-[8px] py-[10px] justify-center flex-col gap-[32px]"  >
                        <div className="w-full">
                            {/* Tabs */}
                            <div className="flex space-x-4 flex-wrap sm:justify-start justify-center items-center gap-[12px] sm:gap-0 ">
                                {[
                                    "Strategies",
                                    "Time",
                                    "Ads",
                                    "Demographics",
                                    "Screens",
                                    "Inventory",
                                    "Geography",
                                    "Audiences",
                                ].map((tab, index) => (
                                    <button
                                        key={index}
                                        className={`px-[19px] py-[7px] rounded-lg text-sm font-semibold text-[#7C7C7C] border-[2px] border-[#E5E7EB]`}
                                        style={{ boxShadow: "0 1px 5px 0 rgb(0 0 0 / 0.05)" }}
                                    >

                                        {tab}
                                    </button>
                                ))}
                            </div>

                        </div>
                    </div>
                </div>
                <div className="w-full flex items-center bg-white rounded-[10px] justify-center  flex-col" style={{ boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)" }}>
                    <div className="w-full mx-auto  mb-[20px] flex items-center px-[34px] py-[16px] justify-center flex-col gap-[32px]"  >
                        <div className="w-full">
                            {/* Table */}
                            <div className="w-full">
                                <div className="">
                                    {/* Table Header */}
                                    <table className="w-full text-sm text-left font-medium text-textColor">
                                        <thead className="w-full flex items-center justify-center">
                                            <tr className="w-full flex items-center justify-between flex-wrap">
                                                {[
                                                    "Name",
                                                    "Spend",
                                                    "Households",
                                                    "Impressions",
                                                    "CPM",
                                                    "Completed",
                                                    "Cost per view",
                                                    "View-through rate",
                                                ].map((header, index) => (
                                                    <th
                                                        key={index}
                                                        className="px-2 py-3 font-medium whitespace-nowrap "
                                                    >
                                                        <div className="flex items-center gap-[5px]">
                                                            {header} <Image
                                                                src="/img/double_arrow.png"
                                                                alt="Check"
                                                                width={16}
                                                                height={16}
                                                                className="w-[7px] h-[11px]"
                                                            />
                                                        </div>
                                                    </th>
                                                ))}
                                            </tr>
                                        </thead>
                                    </table>
                                </div>

                                {/* Table Body */}
                                <div className=" flex flex-col items-center text-center mt-[45px]">
                                    {/* Icon */}
                                    <Image
                                        src="/img/Reporting.png"
                                        alt="Check"
                                        width={16}
                                        height={16}
                                        className={`size-[35px]`}
                                    />

                                    {/* Heading */}
                                    <h3 className="text-sm font-medium text-headingColor mb-6 mt-[13px]">
                                        Reporting is only available when your <br /> campaign is launched
                                    </h3>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-full flex items-center mt-[23px] justify-center  flex-col sm:mb-[13px] mb-[23px]" >
                    <div
                        className="w-full flex sm:items-end items-center sm:justify-end justify-center gap-4 "

                    >
                        <button

                            type="button"
                            className="sm:py-[10px] sm:px-[16px] px-[10px] py-[7px] flex items-center gap-[5px]  outline-none text-sm font-medium bg-white text-[#10213C] border border-[#D0D5DD] rounded-[10px]"
                        >
                            <p > Edit columns</p>
                            <Image
                                src="/img/arrow_down.png"
                                alt="Arrow Down"
                                width={16}
                                height={16}
                                className={`sm:size-[20px] size-[15px]  mt-[2px] transform transition-transform `}
                            />

                        </button>
                        <button
                            type="button"
                            className="text-[#054CCE] flex items-center gap-1 border-[#054CCE] border bg-transparent  sm:py-[10px] sm:px-[16px] px-[10px] py-[7px] outline-none text-sm font-medium  rounded-[10px]"

                        >
                            <p className="">  Download report</p>
                            <Image
                                src="/img/Download_eport.svg"
                                alt="Arrow Down"
                                width={16}
                                height={16}
                                className={`sm:size-[20px] size-[15px] mt-[2px] transform transition-transform `}
                            />

                        </button>
                    </div>
                </div>

            </div>
        </>
    );
}

export default Conlusion;
