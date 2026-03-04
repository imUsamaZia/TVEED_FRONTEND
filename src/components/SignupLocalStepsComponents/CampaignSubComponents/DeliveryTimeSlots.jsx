"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { convertBackendFormatToUI, isDayPartingEmpty } from "@/util/dayPartingConverter";

const DeliveryTimeSlots = ({
  formData,
  handleChange,
  handleBlur,
  values,
  errors,
  touched,
  setFieldValue,
}) => {
  const days = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];
  const uiDays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const hours = Array.from({ length: 24 }, (_, i) =>
    i.toString().padStart(2, "0")
  );

  const [selectedSlots, setSelectedSlots] = useState({});
  const [prevDayParting, setPrevDayParting] = useState(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (errors && touched && errors.day_parting && touched.day_parting) {
      wrapperRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [errors?.day_parting, touched?.day_parting]);

  useEffect(() => {
    console.log("🔍 DeliveryTimeSlots useEffect triggered");
    console.log("  values.day_parting:", values.day_parting);
    console.log("  prevDayParting:", prevDayParting);

    const defaultHours = Array.from({ length: 24 }, (_, i) => i).slice(6); 
    const defaultSlots = uiDays.reduce(
      (acc, d) => ({ ...acc, [d]: [...defaultHours] }),
      {}
    );

    const dayPartingChanged =
      JSON.stringify(prevDayParting) !== JSON.stringify(values.day_parting);

    if (dayPartingChanged) {
      console.log("📝 day_parting changed, reinitializing...");
      if (values.day_parting && !isDayPartingEmpty(values.day_parting)) {
        
        const converted = convertBackendFormatToUI(values.day_parting);
        console.log("✅ Setting selectedSlots from converted day_parting:", converted);
        setSelectedSlots(converted);
      } else {
        console.log("📭 day_parting empty — setting default selectedSlots (06-23)", defaultSlots);
        setSelectedSlots(defaultSlots);
        updateFormik(defaultSlots);
      }
      setPrevDayParting(values.day_parting);
    }
  }, [values.day_parting, uiDays]);
  const toAMPM = (hour) => {
    const h = parseInt(hour);
    const suffix = h >= 12 ? "PM" : "AM";
    const hour12 = h % 12 === 0 ? 12 : h % 12;

    return `${hour12.toString().padStart(2, "0")}:00 ${suffix}`;
  };
  const toAMPMEnd = (hour) => {
    const h = parseInt(hour);
    const suffix = h >= 12 ? "PM" : "AM";
    const hour12 = h % 12 === 0 ? 12 : h % 12;

    return `${hour12.toString().padStart(2, "0")}:59 ${suffix}`;
  };
  const convertDaySlotsToRanges = (daySlots) => {
    if (!daySlots || daySlots.length === 0) return [];

    const sorted = [...daySlots].sort((a, b) => a - b);

    const ranges = [];
    let start = sorted[0];
    let end = sorted[0];

    for (let i = 1; i < sorted.length; i++) {
      if (sorted[i] === end + 1) {
        end = sorted[i]; // still consecutive
      } else {
        ranges.push({
          start: toAMPM(start),
          end: toAMPMEnd(end),
        });
        start = sorted[i];
        end = sorted[i];
      }
    }

    // push final
    ranges.push({
      start: toAMPM(start),
      end: toAMPMEnd(end),
    });

    return ranges;
  };

  const generateBackendFormat = (selected) => {
    const output = {};

    days.forEach((day, index) => {
      const uiDay = uiDays[index]; // SUN → sunday mapping
      output[day] = convertDaySlotsToRanges(selected[uiDay] || []);
    });
    console.log("📤 FINAL BACKEND FORMAT:", output);
    return output;
  };

  const updateFormik = (updated) => {
    const backendFormat = generateBackendFormat(updated);

    if (setFieldValue) {
      setFieldValue("day_parting", backendFormat);
    }
  };
  const handleTimeSlotToggle = (uiDay, hour) => {
    const hourNum = parseInt(hour);

    setSelectedSlots((prev) => {
      const daySlots = prev[uiDay] || [];

      const newSlots = daySlots.includes(hourNum)
        ? daySlots.filter((h) => h !== hourNum)
        : [...daySlots, hourNum].sort((a, b) => a - b);

      const updated = { ...prev, [uiDay]: newSlots };
      updateFormik(updated);
      return updated;
    });
  };

  /* -----------------------------------------
       Toggle an entire day
  ----------------------------------------- */
  const handleDayHeaderClick = (uiDay) => {
    setSelectedSlots((prev) => {
      const daySlots = prev[uiDay] || [];
      const allHours = Array.from({ length: 24 }, (_, i) => i);
      const newSlots = daySlots.length === 24 ? [] : allHours;

      const updated = { ...prev, [uiDay]: newSlots };
      updateFormik(updated);
      return updated;
    });
  };

  /* -----------------------------------------
       Toggle full hour column
  ----------------------------------------- */
  const handleHourHeaderClick = (hour) => {
    const hourNum = parseInt(hour);

    setSelectedSlots((prev) => {
      const updated = { ...prev };
      const allHave = uiDays.every((d) => (updated[d] || []).includes(hourNum));

      uiDays.forEach((uiDay) => {
        const slots = updated[uiDay] || [];
        if (allHave) {
          updated[uiDay] = slots.filter((h) => h !== hourNum);
        } else {
          if (!slots.includes(hourNum)) {
            updated[uiDay] = [...slots, hourNum].sort((a, b) => a - b);
          }
        }
      });

      updateFormik(updated);
      return updated;
    });
  };

  /* -----------------------------------------
      Reset all
  ----------------------------------------- */
  const resetAllSelections = () => {
    const reset = uiDays.reduce((acc, d) => ({ ...acc, [d]: [] }), {});
    setSelectedSlots(reset);
    updateFormik(reset);
  };

  return (
    <div className="" ref={wrapperRef} data-field="day_parting">
      <div className="my-6 max-h-[295px] overflow-y-auto">
        <div className="w-full ">
          {/* Hour Header */}
          <div className="flex">
            <div className="w-12"></div>
            {hours.map((hour) => (
              <div
                key={hour}
                className="w-8 h-6 flex items-center justify-center text-xs font-medium text-gray-600 cursor-pointer hover:bg-gray-100"
                onClick={() => handleHourHeaderClick(hour)}
              >
                {hour}
              </div>
            ))}
          </div>

          {/* Days */}
          {uiDays.map((uiDay, index) => (
            <div key={uiDay} className="flex">
              <div
                className="w-12 h-8 flex items-center justify-center text-xs font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                onClick={() => handleDayHeaderClick(uiDay)}
              >
                {uiDay}
              </div>

              {hours.map((hour) => {
                const hourNum = parseInt(hour);
                const isSelected = (selectedSlots[uiDay] || []).includes(
                  hourNum
                );

                return (
                  <div
                    key={`${uiDay}-${hour}`}
                    className={`w-8 h-8 flex items-center justify-center rounded-[4px] text-xs font-medium cursor-pointer border border-gray-200 transition-colors ${
                      isSelected
                        ? "bg-bgBlue text-white hover:bg-blue-600"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                    onClick={() => handleTimeSlotToggle(uiDay, hour)}
                  >
                    {hour}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="w-full flex items-start justify-between mt-[20px]">
        <button
          type="button"
          onClick={resetAllSelections}
          className="bg-transparent border border-borderColor text-white text-sm font-semibold px-[16px] py-[10px] rounded-lg flex items-center space-x-1"
        >
          <span className="forteen_six_hundred !text-[#344054]">Reset</span>
          <Image
            src="/img/reset.svg"
            alt="Reset"
            width={16}
            height={16}
            className="size-[12px]"
          />
        </button>
      </div>
      {errors.day_parting && touched.day_parting && (
        <p className="text-red-500 text-sm mt-2 error_text">{errors.day_parting}</p>
      )}
    </div>
  );
};

export default DeliveryTimeSlots;
