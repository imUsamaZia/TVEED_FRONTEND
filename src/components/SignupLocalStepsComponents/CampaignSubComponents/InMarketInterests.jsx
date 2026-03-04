import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { fetchIndustries } from "@/utils/fetchIndustries";

const InMarketInterests = ({ Audiences, setFieldValue }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [industries, setIndustries] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const getIndustries = async () => {
      const data = await fetchIndustries();

      // ❌ filter out the unwanted Public Administration description
      const filteredData = data.filter(
        (item) =>
          item.description.trim() !==
          "(Small business size standards are not established for this Sector.  Establishments in the Public Administration Sector are Federal, state, and local government agencies which administer and oversee government programs and activities that are not performed by private establishments.)"
      );

      // ✅ sort alphabetically by description
      const sortedData = filteredData.sort((a, b) =>
        a.description.localeCompare(b.description)
      );

      setIndustries(sortedData);
    };

    getIndustries();
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (description) => {
    const updatedCriteria = Audiences.includes(description)
      ? Audiences.filter((criteria) => criteria !== description)
      : [...Audiences, description];

    setFieldValue("Audiences", updatedCriteria);
    // setSearchTerm("");
  };

  const handleReset = () => {
    setFieldValue("Audiences", []);
  };

  const filteredIndustries = industries.filter((item) =>
    item.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full " ref={dropdownRef}>
      {/* Search Input */}
      <div className="outline-none  focus-within:ring-bgBlue focus-within:border-bgBlue mb-[20px] focus-within:border-[2px] font-medium w-full border border-borderColor rounded-[9px] flex justify-center items-center px-[9px] cursor-pointer relative">
        <Image
          src="/img/gray_search.svg"
          alt="search"
          width={23}
          height={23}
          className="w-[24px]"
        />
        <input
          type="text"
          placeholder="Search for audience criteria"
          className="w-full px-2 py-[10px] outline-none text-[16px] font-normal text-[#6B7280]"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => setIsOpen(true)}
        />
      </div>

      {/* Industries Dropdown */}
      {isOpen && (
        <div className=" w-full  bg-white border border-borderColor rounded-lg max-h-[330px] overflow-auto">
          {filteredIndustries.length > 0 ? (
            filteredIndustries.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-2 border-b border-borderColor cursor-pointer hover:bg-gray-100"
                onClick={() => handleSelect(item.description)}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`text-lg border border-borderColor size-[20px] rounded-full ${
                      Audiences.includes(item.description)
                        ? "bg-bgBlue"
                        : "bg-transparent"
                    }`}
                  ></span>

                  <div className="flex items-start flex-col">
                    <h3 className="forteen_six_hundred leading-[15px]">
                      {item.description}
                    </h3>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-4 text-center text-gray-500">
              No industries found matching "{searchTerm}"
            </div>
          )}
        </div>
      )}

      {/* Selected Audiences */}
      <div className="w-full flex items-start justify-between mt-[20px]">
        <div className="text-sm text-gray-600 flex flex-col items-start w-full">
          <h3 className="forteen_six_hundred">Selected audiences:</h3>
          <div className="flex flex-wrap gap-2 mt-2 w-full">
            {Audiences.length > 0 ? (
              Audiences.map((description) => (
                <div
                  key={description}
                  className="flex items-center gap-2 bg-gray-50 rounded-full px-3 py-1 border border-gray-200"
                >
                  <span className="forteen_four_hundred break-words max-w-[520px]">
                    {description}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelect(description);
                    }}
                    className="text-gray-400 hover:text-gray-600 ml-1"
                  >
                    ×
                  </button>
                </div>
              ))
            ) : (
              <p className="forteen_four_hundred">No criteria selected</p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="bg-transparent border border-borderColor text-white text-sm font-semibold px-[16px] py-[10px] rounded-lg flex items-center space-x-1 flex-shrink-0 ml-4"
        >
          <span className="forteen_six_hundred !text-[#344054]">Reset</span>
          <Image
            src="/img/reset.svg"
            alt="Reset"
            width={16}
            height={16}
            className="size-[15px]"
          />
        </button>
      </div>
    </div>
  );
};

export default InMarketInterests;
