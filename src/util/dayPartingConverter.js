/**
 * Validate if AudienceLocation object has valid location data
 */
export const isLocationEmpty = (audienceLocation) => {
  if (!audienceLocation) return true;
  
  // Check if location has a type
  if (!audienceLocation.type || audienceLocation.type.trim() === "") return true;
  
  // If type is "NationWide", it's valid
  if (audienceLocation.type === "NationWide") return false;
  
  // For other types, ensure at least one selection is made
  return false;
};

/**
 * Convert backend dayParting format to UI selectedSlots format
 * Backend: { sunday: [], tuesday: [{start: "02:00 PM", end: "02:59 PM"}] }
 * UI: { SUN: [2, 3], TUE: [14, 15] }
 */
export const convertBackendFormatToUI = (dayParting) => {
  if (!dayParting) {
    console.log("❌ dayParting is empty");
    return {};
  }

  const uiDays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
  const selectedSlots = {};

  days.forEach((day, index) => {
    const uiDay = uiDays[index];
    selectedSlots[uiDay] = [];

    if (dayParting[day] && Array.isArray(dayParting[day])) {
      dayParting[day].forEach((slot) => {
        if (slot.start && slot.end) {
          const startHour = parseAmPmTo24Hour(slot.start);
          const endHour = parseAmPmTo24Hour(slot.end);

          console.log(`  ${day} - ${slot.start} to ${slot.end} = hours ${startHour} to ${endHour}`);

          // Add all hours from start to end (inclusive)
          for (let h = startHour; h <= endHour; h++) {
            if (!selectedSlots[uiDay].includes(h)) {
              selectedSlots[uiDay].push(h);
            }
          }
        }
      });
      selectedSlots[uiDay].sort((a, b) => a - b);
    }
  });

  console.log("✅ Converted selectedSlots:", selectedSlots);
  return selectedSlots;
};

/**
 * Convert AM/PM format to 24-hour format
 * "02:00 PM" → 14
 * "08:00 AM" → 8
 * "12:00 AM" → 0
 * "12:00 PM" → 12
 */
export const parseAmPmTo24Hour = (timeStr) => {
  if (!timeStr) return 0;

  const match = timeStr.match(/(\d{1,2}):(\d{2})\s(AM|PM)/i);
  if (!match) return 0;

  let hour = parseInt(match[1]);
  const meridiem = match[3].toUpperCase();

  if (meridiem === "AM") {
    if (hour === 12) hour = 0; // 12 AM is 0 hours
  } else {
    // PM
    if (hour !== 12) hour += 12; // 1 PM is 13, but 12 PM stays 12
  }

  return hour;
};

/**
 * Validate if selectedSlots object is empty
 */
export const isDayPartingEmpty = (selectedSlots) => {
  if (!selectedSlots) return true;
  return Object.values(selectedSlots).every(
    (daySlots) => !Array.isArray(daySlots) || daySlots.length === 0
  );
};
