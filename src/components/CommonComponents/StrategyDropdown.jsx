import { useState, useRef, useEffect } from "react";
import Image from "next/image";

const StrategyDropdown = ({
  label,
  placeholder,
  options,
  onSelect,
  selectedValue,
  border_borderColor = "border-borderColor",
  className = "",
  showIcons = false,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const toggleDropdown = () => {
    setIsDropdownOpen((prevState) => !prevState);
  };

  const handleOptionClick = (option) => {
    if (onSelect) {
      onSelect(option.description);
    }
    setIsDropdownOpen(false);
  };

  const findSelectedOption = (value) => {
    return options.find((option) => option.description === value);
  };

  const getDisplayValue = () => {
    if (!selectedValue) return "";
    const selectedOption = findSelectedOption(selectedValue);
    return selectedOption ? selectedOption.description : selectedValue;
  };

  return (
    <div className="basic_information_Input_feilds">
      <label htmlFor={label} className="label">
        {label}
      </label>
      <div ref={dropdownRef} className="relative w-full">
        <div
          className={`outline-none focus-within:ring-bgBlue focus-within:border-bgBlue focus-within:border-[2px] font-medium w-full border ${border_borderColor} ${className} rounded-[9px] flex justify-center items-center px-[9px] cursor-pointer`}
          style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
          onClick={toggleDropdown}
        >
          <input
            type="text"
            id={label}
            placeholder={placeholder}
            className="py-[10px] text-sm outline-none w-full cursor-pointer font-medium text-textColor"
            value={getDisplayValue()}
            readOnly
          />
          <Image
            src="/img/arrow_down.png"
            alt="Arrow"
            width={18}
            height={18}
            className={`w-[20px] h-[20px] mt-[2px] transform transition-transform duration-300 ${
              isDropdownOpen ? "rotate-180" : "0"
            }`}
          />
        </div>
        <ul
          className={`absolute top-[45px] left-0 z-10 bg-white rounded-md shadow-md w-full overflow-auto transition-all duration-300 ease-in-out transform origin-top ${
            isDropdownOpen
              ? "max-h-[170px] opacity-100 scale-y-100"
              : "max-h-0 opacity-0 scale-y-95"
          }`}
          style={{ transitionProperty: "max-height, opacity, transform" }}
        >
          {options.length > 0 ? (
            options.map((item) => (
              <li
                key={item.id}
                onClick={() => handleOptionClick(item)}
                className={`cursor-pointer px-4 py-2 hover:bg-gray-100 ${
                  selectedValue === item.description
                    ? "bg-blue-50 text-blue-600"
                    : ""
                }`}
              >
                {item.description}
              </li>
            ))
          ) : (
            <li className="text-gray-400 px-4 py-2">No options available</li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default StrategyDropdown;
