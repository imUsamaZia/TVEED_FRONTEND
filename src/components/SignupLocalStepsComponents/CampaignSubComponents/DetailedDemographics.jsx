import React from "react";
import Image from "next/image";
import {
  householdIncome,
  householdNetWorth,
  languages,
  ethnicities,
} from "../../../data/data";
import { ChevronUpIcon, ChevronDownIcon } from "@heroicons/react/24/solid";

const Section = ({ title, items, selectedItems, onSelect, icon }) => (
  <div className="w-full flex flex-col mt-[20px]">
    <p className="forteen_six_hundred !text-[#667085]">{title}</p>
    <div
      className="w-full border border-borderColor p-6 rounded-lg mt-[13px]"
      style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
    >
      <div className="flex flex-wrap gap-[16px]">
        {items.map(({ id, label }) => (
          <button
            type="button"
            key={id}
            className={`px-[8px] flex items-center border ${
              selectedItems.includes(label)
                ? "bg-[#D1E7FF] border-bgBlue text-bgBlue"
                : "bg-[#EEF2FF] "
            } text-[#667085] gap-[4px] py-[4px] rounded-[20px]`}
            onClick={() => onSelect(label)}
          >
            <Image
              src={selectedItems.includes(label) ? "/img/check.svg" : icon}
              alt="Icon"
              width={16}
              height={16}
              className={
                selectedItems.includes(label)
                  ? "size-[15px] mt-[2px] "
                  : "size-[12px] mt-[2px]"
              }
            />
            <p className="text-base font-medium">{label}</p>
          </button>
        ))}
      </div>
    </div>
  </div>
);

const DetailedDemographics = ({ setFieldValue, values }) => {
  // State for each section
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(true);

  // Update Formik state when selections change
  const handleSelect = (field, label) => {
    let updatedSelection = [...values[field]];

    if (field === "Language") {
      if (label === "Any") {
        // If "Any" clicked → reset to only "Any"
        updatedSelection = ["Any"];
      } else {
        // Remove "Any" if selecting other languages
        updatedSelection = updatedSelection.filter((item) => item !== "Any");

        if (updatedSelection.includes(label)) {
          // Unselect language
          updatedSelection = updatedSelection.filter((item) => item !== label);
        } else {
          // Add language
          updatedSelection.push(label);
        }

        // If both English + Spanish selected → auto add "Any"
        if (
          updatedSelection.includes("English") &&
          updatedSelection.includes("Spanish")
        ) {
          updatedSelection = ["English", "Spanish", "Any"];
        }
      }
    } else {
      // Default logic for other sections
      if (updatedSelection.includes(label)) {
        updatedSelection = updatedSelection.filter((item) => item !== label);
      } else {
        updatedSelection.push(label);
      }
    }

    setFieldValue(field, updatedSelection);
  };

  // Reset all sections
  const handleReset = () => {
    setFieldValue("EstimatedHouseHoldIncome", []);
    setFieldValue("EstimatedHouseHoldNetWorth", []);
    setFieldValue("Language", []);
    setFieldValue("Ethnicity", []);
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div
        className="flex items-start justify-between cursor-pointer"
        onClick={() => setIsDropdownOpen((prev) => !prev)}
      >
        <div className="flex flex-col items-start">
          <h2 className="forteen_six_hundred">Detailed demographics</h2>
          <p className="sm:text-sm text-[12px] text-[#667085] font-normal">
            Target audience by household incomes, languages, and more.
          </p>
        </div>
        {isDropdownOpen ? (
          <ChevronDownIcon className="sm:size-[20px] size-[18px]  text-gray-500 sm:block hidden" />
        ) : (
          <ChevronUpIcon className="sm:size-[20px] size-[18px] text-gray-500 sm:block hidden" />
        )}
      </div>

      <div
        className={`transition-all duration-300 overflow-hidden ${
          isDropdownOpen ? "sm:max-h-[1000px] h-auto" : "sm:max-h-0 h-auto"
        }`}
      >
        <div className="w-full flex flex-col mt-[18px]">
          <Section
            title="Estimated household income (USD)"
            items={householdIncome}
            selectedItems={values.EstimatedHouseHoldIncome }
            onSelect={(label) => handleSelect("EstimatedHouseHoldIncome", label)}
            icon="/img/age_add.png"
          />
          <Section
            title="Estimated household net worth (USD)"
            items={householdNetWorth}
            selectedItems={values.EstimatedHouseHoldNetWorth}
            onSelect={(label) => handleSelect("EstimatedHouseHoldNetWorth", label)}
            icon="/img/age_add.png"
          />
          <Section
            title="Language"
            items={languages}
            selectedItems={values.Language}
            onSelect={(label) => handleSelect("Language", label)}
            icon="/img/age_add.png"
          />
          {/* <Section
                        title="Ethnicity"
                        items={ethnicities}
                        selectedItems={values.Ethnicity}
                        onSelect={(label) => handleSelect("Ethnicity", label)}
                        icon="/img/age_add.png"
                    /> */}
          <div className="w-full flex justify-end mt-[20px]">
            <button
              type="button"
              onClick={handleReset}
              className="bg-transparent border border-borderColor text-sm font-semibold px-[16px] py-[10px] rounded-lg flex items-center space-x-1"
            >
              <span className="forteen_six_hundred !text-[#344054]">Reset</span>
              <Image src="/img/reset.svg" alt="Reset" width={16} height={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailedDemographics;
