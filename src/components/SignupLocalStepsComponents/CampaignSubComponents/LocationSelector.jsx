"use client";

import { useState, useEffect } from "react";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import { useRef } from "react";
import { getLocation } from "@/api/Strategy/strategy.api";

const radiusOptions = [
  // { id: "1", name: "1 mile" },
  // { id: "5", name: "5 miles" },
  { id: "10", name: "10 miles" },
  { id: "25", name: "25 miles" },
  { id: "50", name: "50 miles" },
];

const CustomDropdown = ({
  label,
  options,
  selected,
  setSelected,
  disabled = false,
  searchable = false,
  grouped = false,
  multiple = false,
  selectedItems = [],
  onToggleItem = () => { },
}) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const filteredOptions = searchable
    ? grouped
      ? options
        .map((group) => {
          const filteredItems = group.items.filter((item) =>
            item.name.toLowerCase().includes(search.toLowerCase())
          );
          return { ...group, items: filteredItems };
        })
        .filter((group) => group.items.length > 0)
      : options.filter((opt) =>
        opt.name.toLowerCase().includes(search.toLowerCase())
      )
    : options;

  return (
    <div className="relative mb-4" ref={dropdownRef}>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <div
        className={`flex items-center justify-between w-full p-2 border rounded-md cursor-pointer transition ${disabled ? "bg-gray-100 opacity-50 cursor-not-allowed" : "bg-white"
          }`}
        onClick={() => !disabled && setOpen(!open)}
      >
        <span>
          {multiple && selectedItems.length > 0
            ? `${selectedItems.length} selected`
            : selected
              ? options.find((opt) => opt.id === selected)?.name
              : "Select an option"}
        </span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-gray-500" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-500" />
        )}
      </div>

      {open && (
        <div className=" mt-1 w-full bg-white border rounded-md shadow-lg max-h-56 overflow-auto">
          {searchable && (
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full p-2 border-b rounded-t-md outline-none"
            />
          )}
          {filteredOptions.length > 0 ? (
            grouped ? (
              // Grouped options (for cities/counties by state)
              filteredOptions.map((group) => (
                <div key={group.stateId}>
                  <div className="p-2 font-semibold bg-gray-100 border-b">
                    {group.stateName}
                  </div>
                  {group.items.map((option) => (
                    <div
                      key={option.id}
                      onClick={() => {
                        if (multiple) {
                          onToggleItem(option.id);
                        } else {
                          setSelected(option.id);
                          setOpen(false);
                        }
                      }}
                      className={`p-2 cursor-pointer hover:bg-blue-100 ${multiple && selectedItems.includes(option.id)
                          ? "bg-blue-50 font-medium"
                          : !multiple && selected === option.id
                            ? "bg-blue-50 font-medium"
                            : ""
                        }`}
                    >
                      {multiple ? (
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            checked={selectedItems.includes(option.id)}
                            readOnly
                            className="mr-2"
                          />
                          {option.name}
                        </div>
                      ) : (
                        option.name
                      )}
                    </div>
                  ))}
                </div>
              ))
            ) : multiple ? (
              // Multiple selection options (for states)
              filteredOptions.map((option) => (
                <div
                  key={option.id}
                  onClick={() => onToggleItem(option.id)}
                  className={`p-2 cursor-pointer hover:bg-blue-100 ${selectedItems.includes(option.id)
                      ? "bg-blue-50 font-medium"
                      : ""
                    }`}
                >
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(option.id)}
                      readOnly
                      className="mr-2"
                    />
                    {option.name}
                  </div>
                </div>
              ))
            ) : (
              // Regular single selection options
              filteredOptions.map((option) => (
                <div
                  key={option.id}
                  onClick={() => {
                    setSelected(option.id);
                    setOpen(false);
                  }}
                  className={`p-2 cursor-pointer hover:bg-blue-100 ${selected === option.id ? "bg-blue-50 font-medium" : ""
                    }`}
                >
                  {option.name}
                </div>
              ))
            )
          ) : (
            <p className="p-2 text-gray-500 text-sm">No options found</p>
          )}

          <div className="sticky bottom-0 right-0 bg-white border-t p-2 flex justify-end">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-1 rounded-md shadow"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const LocationSelector = ({ AudienceLocation, setFieldValue, setTouched, errors = {}, touched = {} }) => {
  const [selectedType, setSelectedType] = useState("");
  const [selectedStates, setSelectedStates] = useState([]);
  const [selectedDma, setSelectedDma] = useState("");
  const [lastAudienceLocation, setLastAudienceLocation] = useState(null);

  // State for API data
  const [locationTypes] = useState([
    { id: "NationWide", name: "USA NationWide" },

    { id: "state", name: "State(s)" },
    // { id: "city", name: "City (one or more)" },
    { id: "county", name: "County (one or more)" },
    { id: "dma", name: "DMA" },
    { id: "zipcode", name: "Zip + Radius" },
  ]);

  const stateNameToCode = {
    Alabama: "AL",
    Alaska: "AK",
    Arizona: "AZ",
    Arkansas: "AR",
    California: "CA",
    Colorado: "CO",
    Connecticut: "CT",
    Delaware: "DE",
    "District of Columbia": "DC",
    Florida: "FL",
    Georgia: "GA",
    Hawaii: "HI",
    Idaho: "ID",
    Illinois: "IL",
    Indiana: "IN",
    Iowa: "IA",
    Kansas: "KS",
    Kentucky: "KY",
    Louisiana: "LA",
    Maine: "ME",
    Maryland: "MD",
    Massachusetts: "MA",
    Michigan: "MI",
    Minnesota: "MN",
    Mississippi: "MS",
    Missouri: "MO",
    Montana: "MT",
    Nebraska: "NE",
    Nevada: "NV",
    "New Hampshire": "NH",
    "New Jersey": "NJ",
    "New Mexico": "NM",
    "New York": "NY",
    "North Carolina": "NC",
    "North Dakota": "ND",
    Ohio: "OH",
    Oklahoma: "OK",
    Oregon: "OR",
    Pennsylvania: "PA",
    "Rhode Island": "RI",
    "South Carolina": "SC",
    "South Dakota": "SD",
    Tennessee: "TN",
    Texas: "TX",
    Utah: "UT",
    Vermont: "VT",
    Virginia: "VA",
    Washington: "WA",
    "West Virginia": "WV",
    Wisconsin: "WI",
    Wyoming: "WY",
  };

  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [groupedCities, setGroupedCities] = useState([]);
  const [counties, setCounties] = useState([]);
  const [groupedCounties, setGroupedCounties] = useState([]);
  const [dmas, setDmas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCities, setSelectedCities] = useState([]);
  const [selectedCounties, setSelectedCounties] = useState([]);
  const [zipInput, setZipInput] = useState("");
  const [zipCode, setZipCode] = useState([]);
  const [zipError, setZipError] = useState("");
  const [selectedRadius, setSelectedRadius] = useState("");
  const [selectedDmas, setSelectedDmas] = useState([]);

  const wrapperRef = useRef(null);

  useEffect(() => {
    if (errors && touched && errors.AudienceLocation && touched.AudienceLocation) {
      wrapperRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [errors?.AudienceLocation, touched?.AudienceLocation]);

  const fetchData = async (payload) => {
    setLoading(true);
    try {
      const response = await getLocation(payload);
      const data = response?.data ?? response;
      setLoading(false);
      return data;
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
      return { status: "error", data: { results: { location: [] } } };
    }
  };
  useEffect(() => {
    const getStates = async () => {
      const data = await fetchData({ type: "get_states" });
      console.log("States API response:", data);
      if (
        data &&
        data.status === "success" &&
        data.data &&
        data.data.results &&
        data.data.results.location
      ) {
        // map first
        const statesData = data.data.results.location.map((loc) => ({
          id: loc.state_name,
          name: loc.state_name,
        }));

        // ✅ sort alphabetically
        const sortedStates = statesData.sort((a, b) =>
          a.name.localeCompare(b.name)
        );

        setStates(sortedStates);
      } else {
        console.error("Invalid states data format:", data);
        setStates([]);
      }
    };

    getStates();
  }, []);

  // Restore persisted location data when AudienceLocation changes
  useEffect(() => {
    if (!AudienceLocation) return;

    // Only restore if the AudienceLocation data has actually changed
    if (JSON.stringify(lastAudienceLocation) === JSON.stringify(AudienceLocation)) {
      return;
    }

    setLastAudienceLocation(AudienceLocation);

    // Check if this is restoring data from a previous selection
    if (AudienceLocation.type && AudienceLocation.type.trim() !== "") {
      console.log("🔄 Restoring location data:", AudienceLocation);

      setSelectedType(AudienceLocation.type);

      if (AudienceLocation.states && AudienceLocation.states.length > 0) {
        setSelectedStates(AudienceLocation.states);
      }

      if (AudienceLocation.cities && AudienceLocation.cities.length > 0) {
        setSelectedCities(AudienceLocation.cities);
      }

      if (AudienceLocation.counties && AudienceLocation.counties.length > 0) {
        setSelectedCounties(AudienceLocation.counties);
      }

      if (AudienceLocation.dmas && AudienceLocation.dmas.length > 0) {
        setSelectedDmas(AudienceLocation.dmas);
      }

      if (AudienceLocation.zipCode && AudienceLocation.zipCode.length > 0) {
        setZipCode(AudienceLocation.zipCode);
        setZipInput(AudienceLocation.zipCode.join(", "));
      }

      if (AudienceLocation.radius) {
        // Ensure radius is stored as a string so it matches option ids
        setSelectedRadius(String(AudienceLocation.radius));
      }
    }
  }, [AudienceLocation]);

  useEffect(() => {
    const getCities = async () => {
      if (selectedType === "city" && selectedStates.length > 0) {
        const allCities = [];
        const groupedCitiesData = [];

        for (const stateId of selectedStates) {
          const stateCode = stateNameToCode[stateId];

          if (!stateCode) {
            console.warn("No state code found for:", stateId);
            continue;
          }

          const data = await fetchData({
            type: "get_cities_by_state",
            states_list: [stateCode],
          });

          console.log(`Cities for state ${stateId} (${stateCode}):`, data);

          if (
            data &&
            data.status === "success" &&
            data.data &&
            data.data.results &&
            data.data.results.location
          ) {
            const stateCities = data.data.results.location.map(
              (city, index) => ({
                id: `${stateId}-${city.primary_city || `city-${index}`}`,
                name: city.primary_city,
              })
            );

            const sortedCities = stateCities.sort((a, b) =>
              a.name.localeCompare(b.name)
            );

            const uniqueCities = Array.from(
              new Map(sortedCities.map((city) => [city.name, city])).values()
            );

            allCities.push(...uniqueCities);

            const stateName =
              states.find((s) => s.id === stateId)?.name || stateId;
            groupedCitiesData.push({
              stateId,
              stateName,
              items: uniqueCities,
            });
          }
        }

        groupedCitiesData.sort((a, b) =>
          a.stateName.localeCompare(b.stateName)
        );

        setCities(allCities);
        setGroupedCities(groupedCitiesData);
      } else {
        setCities([]);
        setGroupedCities([]);
      }
    };

    getCities();
  }, [selectedStates, selectedType, states]);

  useEffect(() => {
    const getCounties = async () => {
      if (selectedType === "county" && selectedStates.length > 0) {
        const allCounties = [];
        const groupedCountiesData = [];

        for (const stateId of selectedStates) {
          // Convert state name → code
          const stateCode = stateNameToCode[stateId];

          if (!stateCode) {
            console.warn("No state code found for:", stateId);
            continue;
          }

          const data = await fetchData({
            type: "get_county_by_state",
            states_list: [stateCode],
          });

          console.log(`Counties for state ${stateId} (${stateCode}):`, data);

          if (
            data &&
            data.status === "success" &&
            data.data &&
            data.data.results &&
            Array.isArray(data.data.results.location)
          ) {
            const stateCounties = data.data.results.location.map(
              (county, index) => ({
                id: `${stateId}-${county.county_id || county.id || `county-${index}`
                  }`,
                name: county.county_name || county.name || county.county,
              })
            );

            // ✅ sort alphabetically
            const sortedCounties = stateCounties.sort((a, b) =>
              a.name.localeCompare(b.name)
            );

            // ✅ remove duplicates
            const uniqueCounties = Array.from(
              new Map(sortedCounties.map((c) => [c.name, c])).values()
            );

            allCounties.push(...uniqueCounties);

            const stateName =
              states.find((s) => s.id === stateId)?.name || stateId;

            groupedCountiesData.push({
              stateId,
              stateName,
              items: uniqueCounties,
            });
          }
        }

        // ✅ sort states alphabetically
        groupedCountiesData.sort((a, b) =>
          a.stateName.localeCompare(b.stateName)
        );

        setCounties(allCounties);
        setGroupedCounties(groupedCountiesData);
      } else {
        setCounties([]);
        setGroupedCounties([]);
      }
    };

    getCounties();
  }, [selectedStates, selectedType, states]);

  useEffect(() => {
    const getDmas = async () => {
      if (selectedType === "dma") {
        const data = await fetchData({ type: "dma" });
        console.log("DMA API response:", data);

        if (
          data &&
          data.status === "success" &&
          data.data &&
          data.data.results &&
          data.data.results.location
        ) {
          // Store both dma_name and dma number for proper payload
          const sortedDmas = data.data.results.location
            .map((dma) => ({
              id: dma.dma_name,
              name: dma.dma_name,
              dmaNumber: dma.dma, // Store the dma number
            }))
            .sort((a, b) => a.name.localeCompare(b.name));

          setDmas(sortedDmas);
        } else {
          setDmas([]);
        }
      } else {
        setDmas([]);
      }
    };

    getDmas();
  }, [selectedType]);

  useEffect(() => {
    let locationData;

    if (selectedType === "NationWide") {
      locationData = {
        type: "NationWide",
        states: [],
        cities: [],
        counties: [],
        dmas: [],
        zipCode: [],
        radius: "",
      };
    } else {
      locationData = {
        type: selectedType,
        states: selectedStates,
        cities: selectedCities,
        counties: selectedCounties,
        dmas: selectedDmas,
        zipCode,
        radius: selectedRadius,
      };
    }

    setFieldValue("AudienceLocation", locationData);

    // Mark field as touched when user selects a location type
    if (selectedType && setTouched) {
      setTouched((prev) => ({
        ...prev,
        AudienceLocation: true,
      }));
    }
  }, [
    selectedType,
    selectedStates,
    selectedCities,
    selectedCounties,
    selectedDmas,
    selectedRadius,
    zipCode,
    setFieldValue,
    setTouched,
  ]);

  const handleTypeChange = (type) => {
    setSelectedType(type);
    setSelectedStates([]);
    setSelectedCities([]);
    setSelectedCounties([]);
    setSelectedDma("");
    setSelectedDmas([]);
    setCities([]);
    setGroupedCities([]);
    setCounties([]);
    setGroupedCounties([]);
    setDmas([]);
    setZipCode("");
    setSelectedRadius("");
    setZipInput("");
  };

  const toggleStateSelection = (stateId) => {
    if (selectedStates.includes(stateId)) {
      setSelectedStates(selectedStates.filter((id) => id !== stateId));
    } else {
      setSelectedStates([...selectedStates, stateId]);
    }
  };
  const getNameById = (options, id) =>
    options.find((opt) => String(opt.id) === String(id))?.name || "";

  return (
    <div className="w-full px-[4px] mt-[23px]" ref={wrapperRef}>
      <CustomDropdown
        label={
          <span className="flex items-center gap-1">
            Geographic Information
          </span>
        }
        options={locationTypes}
        selected={selectedType}
        setSelected={handleTypeChange}
      />

      {(selectedType === "state" ||
        selectedType === "city" ||
        selectedType === "county") && (
          <>
            <CustomDropdown
              label="Select States"
              options={states}
              selected={""}
              setSelected={() => { }}
              multiple={true}
              selectedItems={selectedStates}
              onToggleItem={toggleStateSelection}
              searchable={true}
            />
            {selectedStates.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedStates.map((stateId) => (
                  <span
                    key={stateId}
                    className="flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                  >
                    {getNameById(states, stateId)}
                    <X
                      className="w-4 h-4 cursor-pointer hover:text-red-500"
                      onClick={() => toggleStateSelection(stateId)}
                    />
                  </span>
                ))}
              </div>
            )}
          </>
        )}

      {selectedType === "city" && (
        <>
          <CustomDropdown
            label="Select Cities"
            options={groupedCities}
            selected={""}
            setSelected={() => { }}
            disabled={selectedStates.length === 0 || cities.length === 0}
            grouped={true}
            multiple={true}
            searchable={true}
            selectedItems={selectedCities}
            onToggleItem={(cityId) => {
              if (selectedCities.includes(cityId)) {
                setSelectedCities(selectedCities.filter((id) => id !== cityId));
              } else {
                setSelectedCities([...selectedCities, cityId]);
              }
            }}
          />

          {selectedCities.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedCities.map((cityId) => {
                const city = cities.find((city) => city.id === cityId);
                return (
                  <span
                    key={cityId}
                    className="flex items-center gap-1 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm"
                  >
                    {city?.name}
                    <X
                      className="w-4 h-4 cursor-pointer hover:text-red-500"
                      onClick={() =>
                        setSelectedCities(
                          selectedCities.filter((id) => id !== cityId)
                        )
                      }
                    />
                  </span>
                );
              })}
            </div>
          )}
        </>
      )}

      {selectedType === "county" && (
        <>
          <CustomDropdown
            label="Select Counties"
            options={groupedCounties}
            selected={""}
            setSelected={() => { }}
            disabled={selectedStates.length === 0 || counties.length === 0}
            grouped={true}
            multiple={true}
            searchable={true}
            selectedItems={selectedCounties}
            onToggleItem={(countyId) => {
              if (selectedCounties.includes(countyId)) {
                setSelectedCounties(
                  selectedCounties.filter((id) => id !== countyId)
                );
              } else {
                setSelectedCounties([...selectedCounties, countyId]);
              }
            }}
          />

          {selectedCounties.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedCounties.map((countyId) => {
                const county = counties.find(
                  (county) => county.id === countyId
                );
                return (
                  <span
                    key={countyId}
                    className="flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                  >
                    {county?.name}
                    <X
                      className="w-4 h-4 cursor-pointer hover:text-red-500"
                      onClick={() =>
                        setSelectedCounties(
                          selectedCounties.filter((id) => id !== countyId)
                        )
                      }
                    />
                  </span>
                );
              })}
            </div>
          )}
        </>
      )}

      {selectedType === "dma" && (
        <>
          <CustomDropdown
            label="Select DMA"
            options={dmas}
            selected={""}
            setSelected={() => { }}
            searchable={true}
            disabled={dmas.length === 0}
            multiple={true}
            selectedItems={selectedDmas}
            onToggleItem={(dmaId) => {
              const dmaObject = dmas.find((d) => d.id === dmaId);
              const dmaNumber = dmaObject?.dmaNumber;
              const dmaNumberStr = String(dmaNumber);

              if (selectedDmas.includes(dmaId)) {
                const updatedDmas = selectedDmas.filter((id) => id !== dmaId);
                setSelectedDmas(updatedDmas);
                const updatedZip = zipCode.filter(
                  (code) => code !== dmaNumberStr
                );
                setZipCode(updatedZip);
                setZipInput(updatedZip.join(", "));
              } else {
                const updatedDmas = [...selectedDmas, dmaId];
                setSelectedDmas(updatedDmas);

                let updatedZip = [...zipCode];
                if (dmaNumber && !updatedZip.includes(dmaNumberStr)) {
                  updatedZip.push(dmaNumberStr);
                }
                setZipCode(updatedZip);
                setZipInput(updatedZip.join(", "));
              }
            }}
          />

          {selectedDmas.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedDmas.map((dmaId) => {
                const dma = dmas.find((d) => d.id === dmaId);
                return (
                  <span
                    key={dmaId}
                    className="flex items-center gap-1 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm"
                  >
                    {dma?.name}
                    <X
                      className="w-4 h-4 cursor-pointer hover:text-red-500"
                      onClick={() => {
                        const updated = selectedDmas.filter(
                          (id) => id !== dmaId
                        );
                        setSelectedDmas(updated);

                        const updatedZip = zipCode.filter(
                          (code) => code !== String(dma.dmaNumber)
                        );
                        setZipCode(updatedZip);

                        // Update input field
                        setZipInput(updatedZip.join(", "));
                      }}
                    />
                  </span>
                );
              })}
            </div>
          )}

          {/* ✅ Show Zip  fields when DMA is selected */}
          {selectedDmas.length > 0 && (
            <>
              <div className="mt-6 pt-6 border-t">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    DMA
                  </label>
                  <input
                    type="text"
                    placeholder=""
                    value={zipInput}
                    onChange={(e) => {
                      const value = e.target.value.replace(/[^0-9,\s]/g, "");
                      setZipInput(value);

                      const codes = value
                        .split(/[,\s]+/)
                        .filter((code) => code.length === 5)
                        .filter(
                          (code, index, self) => self.indexOf(code) === index
                        );

                      setZipCode(codes);

                      const allCodes = value.split(/[,\s]+/);
                      const incompleteCode = allCodes.find(
                        (code) => code.length > 0 && code.length !== 5
                      );

                      if (incompleteCode) {
                        setZipError(
                          "Invalid ZIP code format. Use 5-digit ZIPs separated by spaces or commas"
                        );
                      } else {
                        setZipError("");
                      }
                    }}
                    className={`w-full p-2 border cursor-not-allowed rounded-md focus:ring-2 focus:ring-blue-500 outline-none ${zipError ? "border-red-500" : ""
                      }`}
                  />

                  {zipError && (
                    <p className="text-red-500 text-sm mt-1">{zipError}</p>
                  )}
                </div>

                {zipCode.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {zipCode.map((z, idx) => (
                      <span
                        key={idx}
                        className="flex items-center gap-1 bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm"
                      >
                        {z}
                        <X
                          className="w-4 h-4 cursor-pointer hover:text-red-500"
                          onClick={() => {
                            const updated = zipCode.filter((x) => x !== z);
                            setZipCode(updated);

                            // Also remove from the input field
                            const updatedInput = zipInput
                              .split(/\s+/)
                              .filter((code) => code !== z)
                              .join(" ")
                              .trim();

                            // Add trailing space if needed
                            setZipInput(updatedInput ? updatedInput + " " : "");
                          }}
                        />
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </>
      )}

      {/* Zip + Radius */}
      {selectedType === "zipcode" && (
        <>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Zip
            </label>
            <input
              type="text"
              placeholder="Enter 5-digit zip codes"
              value={zipInput}
              onChange={(e) => {
                // Allow only numbers, spaces, and commas
                const value = e.target.value.replace(/[^0-9,\s]/g, "");
                setZipInput(value);

                const codes = value
                  .split(/[,\s]+/) // ✅ Split by space OR comma
                  .filter((code) => code.length === 5) // Only keep valid 5-digit codes
                  .filter((code, index, self) => self.indexOf(code) === index); // Remove duplicates

                setZipCode(codes);

                // Check for incomplete zip codes (not 5 digits but not empty)
                const allCodes = value.split(/[,\s]+/);
                const incompleteCode = allCodes.find(
                  (code) => code.length > 0 && code.length !== 5
                );

                if (incompleteCode) {
                  setZipError(
                    "Invalid ZIP code format. Use 5-digit ZIPs separated by spaces or commas"
                  );
                } else {
                  setZipError("");
                }
              }}
              className={`w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none ${zipError ? "border-red-500" : ""
                }`}
            />

            {zipError && (
              <p className="text-red-500 text-sm mt-1">{zipError}</p>
            )}
          </div>

          {zipCode.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {zipCode.map((z, idx) => (
                <span
                  key={idx}
                  className="flex items-center gap-1 bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm"
                >
                  {z}
                  <X
                    className="w-4 h-4 cursor-pointer hover:text-red-500"
                    onClick={() => {
                      // Remove zip from the list
                      const updated = zipCode.filter((x) => x !== z);
                      setZipCode(updated);

                      // Also remove from the input field
                      const updatedInput = zipInput
                        .split(/\s+/)
                        .filter((code) => code !== z)
                        .join(" ")
                        .trim();

                      // Add trailing space if needed
                      setZipInput(updatedInput ? updatedInput + " " : "");
                    }}
                  />
                </span>
              ))}
            </div>
          )}

          <CustomDropdown
            label="Radius (In Miles)"
            options={radiusOptions}
            selected={selectedRadius}
            setSelected={setSelectedRadius}
          />

          {selectedRadius && (
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="flex items-center gap-1 bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm">
                {getNameById(radiusOptions, selectedRadius)}
                <X
                  className="w-4 h-4 cursor-pointer hover:text-red-500"
                  onClick={() => setSelectedRadius("")}
                />
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default LocationSelector;
