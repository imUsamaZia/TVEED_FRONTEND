import { LoaderCircle } from "lucide-react";
import React from "react";
const CommonButton = ({ onCancel, btnText, isLoading, disabled = false }) => {
  return (
    <div
      className="w-full border-t flex items-end justify-end gap-4 px-[34px] py-[20px] bg-[#FCFCFD]"
      style={{ borderRadius: "0 0 10px 10px" }}
    >
      <button
        onClick={onCancel}
        type="button"
        className={`w-[81px] h-[42px] outline-none font-sm font-medium bg-white text-[#10213C] border border-[#D0D5DD] rounded-[10px] ${
          disabled && "cursor-not-allowed"
        }`}
        disabled={disabled}
      >
        Cancel
      </button>
      <button
        type="submit"
        className={`bg-[#054CCE] w-auto px-[17px] h-[42px] outline-none font-sm font-medium text-white rounded-[10px] flex items-center justify-center gap-2 ${
          disabled || isLoading
            ? "cursor-not-allowed opacity-70"
            : "hover:bg-[#043a9e]"
        }`}
        disabled={disabled || isLoading}
      >
        {isLoading ? (
          <>
            <LoaderCircle className="w-4 h-4 animate-spin" />
            {btnText || "Processing..."}
          </>
        ) : (
          btnText || "Continue"
        )}
      </button>
    </div>
  );
};

export default CommonButton;
