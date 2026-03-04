import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

const Dropdown = ({
    label,
    placeholder,
    options,
    onSelect,
    selectedValue,
    border_borderColor = "border-borderColor",
    className = "",
    showIcons = false // New prop to control icon display
}) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener('click', handleClickOutside);
        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, []);

    const toggleDropdown = () => {
        setIsDropdownOpen((prevState) => !prevState);
    };

    const handleOptionClick = (option) => {
        if (onSelect) {
            // Pass the whole option object if showIcons is true, otherwise just the value
            onSelect(showIcons ? option : (typeof option === 'object' ? option.sectorDescription : option));
        }
        setIsDropdownOpen(false);
    };

    // Function to get display value
    const getDisplayValue = (value) => {
        if (!value) return '';
        if (typeof value === 'object') return value.sectorDescription;
        return value;
    };

    return (
        <div className="basic_information_Input_feilds">
            <label htmlFor={label} className="label">
                {label}
            </label>
            <div ref={dropdownRef} className="relative w-full">
                <div
                    className={`outline-none focus-within:ring-bgBlue focus-within:border-bgBlue focus-within:border-[2px] font-medium w-full border ${border_borderColor} ${className} rounded-[9px] flex justify-center items-center px-[9px] cursor-pointer`}
                    style={{ boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.05)' }}
                    onClick={toggleDropdown}
                >
                    <input
                        type="text"
                        id={label}
                        placeholder={placeholder}
                        className="py-[10px] text-sm outline-none w-full cursor-pointer font-medium text-textColor"
                        value={getDisplayValue(selectedValue)}
                        readOnly
                    />
                    <Image
                        src="/img/arrow_down.png"
                        alt="Arrow"
                        width={18}
                        height={18}
                        className={`w-[20px] h-[20px] mt-[2px] transform transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : '0'}`}
                    />
                </div>
                <ul
                    className={`absolute top-[45px] left-0 z-10 bg-white rounded-md shadow-md w-full overflow-auto transition-all duration-300 ease-in-out transform origin-top ${isDropdownOpen ? "max-h-[170px] opacity-100 scale-y-100" : "max-h-0 opacity-0 scale-y-95"
                        }`}
                    style={{ transitionProperty: "max-height, opacity, transform" }}
                >
                    {options.map((option, index) => (
                        <li
                            key={index}
                            className="w-full py-2 px-4 hover:bg-gray-100 cursor-pointer font-medium text-textColor flex items-center gap-2"
                            onClick={() => handleOptionClick(option)}
                        >
                            {showIcons && option.iconUrl && (
                                <Image
                                    src={option.iconUrl}
                                    alt={option.sectorDescription}
                                    width={20}
                                    height={20}
                                    className="w-5 h-5 object-contain"
                                />
                            )}
                            {typeof option === 'object' ? option.sectorDescription : option}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Dropdown;