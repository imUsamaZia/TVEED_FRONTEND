import { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { fetchIndustries } from "@/utils/fetchIndustries";

const IndustryDropdown = ({ values, setFieldValue }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [industryList, setIndustryList] = useState([]);
  const dropdownRef = useRef(null);

  const selectedIndustry = industryList.find(
    (industry) => industry.description === values.industry
  );

  const filteredIndustries = industryList.filter((industry) =>
    industry.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const getIndustries = async () => {
      const data = await fetchIndustries();
      setIndustryList(data);
    };
    getIndustries();
  }, []);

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

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div className="relative">
        <input
          type="text"
          className={`w-full p-3 border border-borderColor rounded-lg focus:border-bgFocusBlue focus:ring-2 focus:ring-bgFocusBlue outline-none`}
          placeholder="Search industry..."
          value={searchTerm || values.industry || ""}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            if (!e.target.value) setFieldValue("industry", "");
          }}
          onClick={() => setIsOpen(!isOpen)}
        />
        <div
          className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <ChevronDown
            className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </div>
      </div>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-borderColor rounded-lg shadow-lg max-h-[193px] overflow-auto">
          {filteredIndustries.length > 0 ? (
            filteredIndustries.map((industry) => (
              <div
                key={industry.id}
                onClick={() => {
                  setFieldValue("industry", industry.description);
                  setSearchTerm(industry.description);
                  setIsOpen(false);
                }}
                className={`p-3 cursor-pointer hover:bg-gray-50 ${
                  values.industry === industry.description
                    ? "bg-bgFocusBlue bg-opacity-10 text-bgFocusBlue"
                    : "text-gray-800"
                }`}
              >
                <span className="truncate">{industry.description}</span>
              </div>
            ))
          ) : (
            <div className="p-3 text-gray-500">No industries found</div>
          )}
        </div>
      )}
    </div>
  );
};

export default IndustryDropdown;
