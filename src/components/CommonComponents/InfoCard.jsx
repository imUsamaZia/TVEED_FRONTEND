import React from "react";
import Image from "next/image";
import { ErrowButton } from "./ErrowButton";
import { AlertCircle } from "lucide-react";

const InfoCard = ({
  message,
  buttonText,
  flex = "flex",
  isDanger = false,
  onButtonClick,
}) => {
  return (
    <div className="w-full flex-col items-center justify-start">
      <div
        className={`border w-full sm:flex-row flex-col sm:justify-between justify-start gap-4 sm:gap-0 rounded-lg px-4 py-[13px] flex sm:items-center mt-2
        ${
          isDanger
            ? "bg-red-50 border-red-500 text-red-600"
            : "bg-[#EFF1FB] border-borderColor text-bgBlue"
        }`}
        style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
      >
        {/* Icon Section */}
        <div className="flex items-center gap-2">
          {isDanger ? (
            <AlertCircle className="text-red-600 size-[18px]" />
          ) : (
            <Image
              src="/img/blue_info.png"
              alt="Info Icon"
              width={16}
              height={16}
              className="size-[15px]"
            />
          )}

          {/* Text Content */}
          <div className="flex-1">
            <p
              className={`text-[16px] font-normal ${
                isDanger ? "text-red-600" : "text-bgBlue"
              }`}
            >
              {message}
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className={`${flex} items-center space-x-2`}>
          <ErrowButton
            onButtonClick={onButtonClick}
            buttonText={buttonText}
            isDanger={isDanger}
          />
        </div>
      </div>
    </div>
  );
};

export default InfoCard;
