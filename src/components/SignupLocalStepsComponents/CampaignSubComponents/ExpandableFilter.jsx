import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { ChevronUpIcon } from "@heroicons/react/24/solid";

const ExpandableFilter = ({
  title,
  description,
  options,
  selectedOptions,
  setSelectedOptions,
  onCreate,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [contentHeight, setContentHeight] = useState(96);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const contentRef = useRef(null);

  const toggleSelection = (option, selectedList, setSelectedList) => {
    let updatedList = [...selectedList];

    if (option === "All") {
      updatedList = ["All"];
    } else {
      updatedList = updatedList.filter((item) => item !== "All");

      if (updatedList.includes(option)) {
        updatedList = updatedList.filter((item) => item !== option);
      } else {
        updatedList.push(option);
      }

      if (updatedList.includes("Male") && updatedList.includes("Female")) {
        updatedList = ["Male", "Female", "All"];
      }
    }

    setSelectedList(updatedList);
  };

  const handleToggle = () => {
    if (!isSmallScreen) {
      setIsExpanded((prev) => !prev);
    }
  };

  useEffect(() => {
    const checkScreenSize = () => {
      setIsSmallScreen(window.innerWidth < 640);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => {
      window.removeEventListener("resize", checkScreenSize);
    };
  }, []);

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(
        isExpanded || isSmallScreen ? contentRef.current.scrollHeight : 0
      );
    }
  }, [isExpanded, isSmallScreen]);

  return (
    <div
      className="w-full border border-borderColor px-6 py-4 rounded-lg"
      style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
    >
      {/* Header */}
      <div
        className={`flex items-center justify-between cursor-pointer ${
          isSmallScreen ? "pointer-events-none" : ""
        }`}
        onClick={handleToggle}
      >
        <div className="flex items-center gap-2">
          <h2 className="forteen_six_hundred">{title}</h2>
        </div>
        {!isSmallScreen && (
          <ChevronUpIcon
            className={`w-5 h-5 text-gray-500 sm:block hidden transition-transform duration-300 ${
              isExpanded ? "rotate-180" : "rotate-0"
            }`}
          />
        )}
      </div>

      {/* Expandable Content */}
      <div
        ref={contentRef}
        className="overflow-hidden transition-[height] duration-300 ease-in-out"
        style={{
          height: isSmallScreen ? "auto" : `${contentHeight}px`,
        }}
      >
        <p className="forteen_four_hundred mt-4">{description}</p>
        <div className="w-full flex sm:justify-between justify-start sm:flex-row flex-col sm:items-center items-start">
          <div className="mt-4 flex flex-wrap gap-3">
            {options.map((option) => (
              <button
                type="button"
                key={option}
                onClick={() =>
                  toggleSelection(option, selectedOptions, setSelectedOptions)
                }
                className={`px-[8px] flex items-center gap-[4px] py-[4px] rounded-[20px] border ${
                  selectedOptions.includes(option)
                    ? "bg-[#EEF2FF] text-bgBlue border-bgBlue"
                    : "bg-[#F5F9FF] text-[#667085] "
                }`}
              >
                {selectedOptions.includes(option) ? (
                  <Image
                    src="/img/check.svg"
                    alt="Check"
                    width={16}
                    height={16}
                    className="size-[14px] mt-[2px]"
                  />
                ) : (
                  <Image
                    src="/img/age_add.png"
                    alt="Check"
                    width={16}
                    height={16}
                    className="size-[12px]"
                  />
                )}
                <p className="text-base font-medium">{option}</p>
              </button>
            ))}
          </div>
          {/* Create Button */}
          <button
            type="button"
            className="bg-transparent border border-borderColor text-white text-sm font-semibold px-[16px] py-[10px] rounded-lg flex items-center space-x-1 mt-4 sm:mt-[1px]"
            onClick={onCreate}
          >
            <span className="forteen_six_hundred !text-[#344054]">Reset</span>
            <Image
              src="/img/reset.svg"
              alt="Check"
              width={16}
              height={16}
              className="size-[15px]"
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExpandableFilter;
