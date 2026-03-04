import React from "react";
import Image from "next/image";

export const ErrowButton = ({ buttonText, isDanger = false, link, onButtonClick }) => {
  const handleClick = () => {
    if (link) {
      // Open link in new tab
      window.open(link, "_blank", "noopener,noreferrer");
    } else if (onButtonClick) {
      // Call the passed click handler
      onButtonClick();
    }
  };

  return (
    <button
      className={`border-[2px] text-sm font-semibold px-[15px] py-[7px] rounded-lg flex items-center space-x-3 group transition-all duration-300
      ${
        isDanger
          ? "border-red-500 text-red-600 bg-red-100 hover:bg-red-200"
          : "border-[#00508D] text-[#00508D] bg-transparent hover:bg-blue-100"
      }`}
      type="button"
      onClick={handleClick}
    >
      <span className={`${isDanger ? "text-red-600" : "text-[#00508D]"}`}>
        {buttonText}
      </span>
      <span className="w-[12px] transform group-hover:translate-x-1 transition-transform duration-300">
        <Image
          src="/img/forward_arrow.png"
          alt="Arrow"
          width={16}
          height={16}
          className="w-[12px]"
        />
      </span>
    </button>
  );
};
