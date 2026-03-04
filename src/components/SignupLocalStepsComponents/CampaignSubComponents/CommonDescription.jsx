import React, { useState } from 'react';
import { ChevronUpIcon, ChevronDownIcon } from "@heroicons/react/24/solid";

const CommonDescription = ({ heading, text, isOpen, toggleSection, btn, border, mb }) => {
    return (
        <div
            className={`flex items-start justify-between cursor-pointer ${mb}`}
            onClick={toggleSection} // Toggling section on click
        >
            <div className="flex flex-col items-start">
                <div className="flex gap-2">
                    <h2 className="font-semibold">{heading}</h2>
                    <button className={`bg-transparent text-[#00508D] text-xs font-medium  ${border} border-[#00508D] px-[7px]  rounded-[20px] flex items-center `}>
                        {btn}
                    </button>
                </div>
                <p className="sm:text-sm text-[12px] text-[#667085] font-normal">{text}</p>
            </div>
            {isOpen ? (
                <ChevronDownIcon className="sm:size-[20px] size-[16px] mt-[2px] text-gray-500  sm:block hidden" />
            ) : (
                <ChevronUpIcon className="sm:size-[20px] size-[16px] mt-[2px] text-gray-500 sm:block hidden" />
            )}
        </div>
    );
};

export default CommonDescription;
