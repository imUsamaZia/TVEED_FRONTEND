import { useState, useRef, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import Image from "next/image";

const CalendarSection = ({ selectedDate, onDateSelect }) => {
    const [showDropdown, setShowDropdown] = useState(false);
    const [activeStartDate, setActiveStartDate] = useState(selectedDate); // Track active start date
    const dateDropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dateDropdownRef.current && !dateDropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const generateMonthDates = (selectedDate) => {
        const year = selectedDate.getFullYear();
        const month = selectedDate.getMonth();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        return Array.from({ length: daysInMonth }, (_, index) => {
            const day = index + 1;
            return new Date(year, month, day);
        });
    };
    const monthDates = generateMonthDates(activeStartDate);

    const formatDate = (date) => {
        return date.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });
    };

    return (
        <div className="w-full flex items-center justify-center flex-col gap-5">
            {/* Select Date Input */}
            <div className="relative w-full" ref={dateDropdownRef}>
                <div className="basic_information_Input_feilds">
                    <label htmlFor="selectDate" className="text-[16px] font-medium text-[#344054] w-1/3">
                        Select date
                    </label>
                    <div
                        className="gap-[6px] focus-within:border-bgBlue  w-full border-borderColor border-[2px] rounded-[9px] flex justify-center items-center px-[9px] cursor-pointer relative"
                        style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                        onClick={() => setShowDropdown(!showDropdown)}
                    >
                        <Image
                            src="/img/Select_date.png"
                            alt="Calendar Icon"
                            width={18}
                            height={18}
                            className={`w-[20px] h-[20px]`}
                        />
                        <input
                            type="text"
                            placeholder="Select a date"
                            value={formatDate(activeStartDate)}
                            className="py-[10px] sm:text-[14px] text-[11px] font-medium text-textColor outline-none w-full cursor-pointer"
                            readOnly
                        />
                        <Image
                            src="/img/arrow_down.png"
                            alt="Arrow"
                            width={18}
                            height={18}
                            className={`w-[20px] h-[20px] mt-[2px] transform ${showDropdown ? "rotate-180" : "rotate-0"}`}
                        />
                    </div>
                    {showDropdown && (
                        <ul className="absolute z-10 bg-white border-borderColor border rounded-md shadow-lg max-h-60 overflow-y-auto mt-[80px] w-full">
                            {monthDates.map((day) => (
                                <li
                                    key={day.toISOString()}
                                    className={`px-4 py-2 text-[15px] text-textColor font-medium cursor-pointer hover:bg-gray-100 ${day.toDateString() === selectedDate.toDateString() ? "bg-blue-100 font-semibold" : ""
                                        }`}
                                    onClick={() => {
                                        onDateSelect(day);
                                        setActiveStartDate(day);
                                        setShowDropdown(false);
                                    }}
                                >
                                    {formatDate(day)}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>

            {/* Calendar */}
            <div className="flex items-center justify-center flex-col border-borderColor border rounded-[9px]">
                <Calendar
                    onChange={(date) => {
                        onDateSelect(date);
                        setActiveStartDate(date);
                    }}
                    value={selectedDate}
                    onActiveStartDateChange={({ activeStartDate }) => setActiveStartDate(activeStartDate)} // Update activeStartDate
                    className="custom-calendar"
                />
            </div>
        </div>
    );
};

export default CalendarSection;
