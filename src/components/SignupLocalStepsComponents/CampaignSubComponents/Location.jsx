import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { BookDashed, ChevronDown } from "lucide-react";

const Location = ({ selectedLocations, setFieldValue }) => {
  const [showMainDropdown, setShowMainDropdown] = useState(false);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [showStateDropdown, setShowStateDropdown] = useState(false);
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [showZipDropdown, setShowZipDropdown] = useState(false);

  const [countrySearch, setCountrySearch] = useState("");
  const [stateSearch, setStateSearch] = useState("");
  const [citySearch, setCitySearch] = useState("");
  const [zipSearch, setZipSearch] = useState("");

  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [zipCodes, setZipCodes] = useState([]);

  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedState, setSelectedState] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);

  const [loading, setLoading] = useState({
    countries: false,
    states: false,
    cities: false,
    zips: false,
  });

  const dropdownRef = useRef(null);

  const fetchLocations = async (type, parentValue = null) => {
    const loadingKey =
      type === "get_countries"
        ? "countries"
        : type === "country"
        ? "states"
        : type === "state"
        ? "cities"
        : "zips";

    setLoading((prev) => ({ ...prev, [loadingKey]: true }));

    try {
      const body = {};

      switch (type) {
        case "get_countries":
          body.type = "get_countries";
          break;
        case "country":
          body.type = "country";
          body.country = parentValue;
          break;
        case "state":
          body.type = "state";
          body.state = parentValue;
          break;
        case "city":
          body.type = "city";
          body.city = parentValue;
          break;
        default:
          break;
      }

      const response = await fetch("https://dev-api.teevd.com/location/fetch", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });
      console.log(response, "response");
      const data = await response.json();
      console.log(data, "data");

      if (data.status === "success" && data.data?.results?.location) {
        const locationData = data.data.results.location;
        let formattedLocations = [];

        switch (type) {
          case "get_countries":
            formattedLocations = locationData
              .map((item) => item.county)
              .filter(Boolean);
            setCountries(formattedLocations);
            break;
          case "country":
            formattedLocations = locationData
              .map((item) => item.state)
              .filter(Boolean);
            setStates(formattedLocations);
            break;
          case "state":
            formattedLocations = locationData
              .map((item) => item.primary_city)
              .filter(Boolean);
            setCities(formattedLocations);
            break;
          case "city":
            formattedLocations = locationData
              .map((item) => item.zip?.toString())
              .filter(Boolean);
            setZipCodes(formattedLocations);
            break;
          default:
            break;
        }
      } else {
        // Reset appropriate state based on type
        switch (type) {
          case "get_countries":
            setCountries([]);
            break;
          case "country":
            setStates([]);
            break;
          case "state":
            setCities([]);
            break;
          case "city":
            setZipCodes([]);
            break;
        }
      }
    } catch (error) {
      console.error("Error fetching locations:", error);
      // Reset appropriate state on error
      switch (type) {
        case "get_countries":
          setCountries([]);
          break;
        case "country":
          setStates([]);
          break;
        case "state":
          setCities([]);
          break;
        case "city":
          setZipCodes([]);
          break;
      }
    } finally {
      setLoading((prev) => ({ ...prev, [loadingKey]: false }));
    }
  };

  // Load countries on component mount
  useEffect(() => {
    fetchLocations("get_countries");
  }, []);

  // Filter functions
  const filteredCountries = countries.filter((country) =>
    country.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const filteredStates = states.filter((state) =>
    state.toLowerCase().includes(stateSearch.toLowerCase())
  );

  const filteredCities = cities.filter((city) =>
    city.toLowerCase().includes(citySearch.toLowerCase())
  );

  const filteredZipCodes = zipCodes.filter((zip) =>
    zip.toLowerCase().includes(zipSearch.toLowerCase())
  );

  // Handle selections
  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setSelectedState(null);
    setSelectedCity(null);
    setStates([]);
    setCities([]);
    setZipCodes([]);
    setStateSearch("");
    setCitySearch("");
    setZipSearch("");
    setShowCountryDropdown(false);
    setShowStateDropdown(true);
    fetchLocations("country", country);
  };

  const handleStateSelect = (state) => {
    setSelectedState(state);
    setSelectedCity(null);
    setCities([]);
    setZipCodes([]);
    setCitySearch("");
    setZipSearch("");
    setShowStateDropdown(false);
    setShowCityDropdown(true);
    fetchLocations("state", state);
  };

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setZipCodes([]);
    setZipSearch("");
    setShowCityDropdown(false);
    setShowZipDropdown(true);
    fetchLocations("city", city);
  };

  const handleZipSelect = (zip) => {
    // Add the complete location to selected locations
    const newLocation = {
      country: selectedCountry,
      state: selectedState,
      city: selectedCity,
      zip: zip,
      displayName: `${selectedCountry}, ${selectedState}, ${selectedCity}, ${zip}`,
    };

    const updatedLocations = [...selectedLocations, newLocation];
    setFieldValue("selectedLocations", updatedLocations);

    // Reset all dropdowns
    setShowMainDropdown(false);
    setShowZipDropdown(false);
    resetAllSelections();
  };

  const resetAllSelections = () => {
    setSelectedCountry(null);
    setSelectedState(null);
    setSelectedCity(null);
    setCountrySearch("");
    setStateSearch("");
    setCitySearch("");
    setZipSearch("");
    setStates([]);
    setCities([]);
    setZipCodes([]);
  };

  const handleReset = () => {
    setFieldValue("selectedLocations", []);
    resetAllSelections();
    setShowMainDropdown(false);
  };

  const removeLocation = (index) => {
    const updated = selectedLocations.filter((_, i) => i !== index);
    setFieldValue("selectedLocations", updated);
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowMainDropdown(false);
        setShowCountryDropdown(false);
        setShowStateDropdown(false);
        setShowCityDropdown(false);
        setShowZipDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="w-full">
      <div className="flex flex-col items-start justify-start w-full relative px-[3px]">
        <div className="w-full mx-auto mt-5" ref={dropdownRef}>
          {/* Main Filter Button */}
          <div className="relative w-full flex items-center justify-center gap-3 flex-col">
            <button
              type="button"
              onClick={() => {
                setShowMainDropdown(!showMainDropdown);
                if (!showMainDropdown) {
                  resetAllSelections();
                }
              }}
              className="flex items-center justify-between px-3 py-2 border border-gray-300 rounded-lg bg-white w-full"
            >
              <div className="flex items-center gap-2">
                <svg
                  width="17"
                  height="16"
                  viewBox="0 0 25 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g id="ion:filter">
                    <path
                      id="Vector"
                      d="M22.625 7.875H2.375C2.07663 7.875 1.79048 7.75647 1.5795 7.5455C1.36853 7.33452 1.25 7.04837 1.25 6.75C1.25 6.45163 1.36853 6.16548 1.5795 5.9545C1.79048 5.74353 2.07663 5.625 2.375 5.625H22.625C22.9234 5.625 23.2095 5.74353 23.4205 5.9545C23.6315 6.16548 23.75 6.45163 23.75 6.75C23.75 7.04837 23.6315 7.33452 23.4205 7.5455C23.2095 7.75647 22.9234 7.875 22.625 7.875ZM18.875 13.125H6.125C5.82663 13.125 5.54048 13.0065 5.3295 12.7955C5.11853 12.5845 5 12.2984 5 12C5 11.7016 5.11853 11.4155 5.3295 11.2045C5.54048 10.9935 5.82663 10.875 6.125 10.875H18.875C19.1734 10.875 19.4595 10.9935 19.6705 11.2045C19.8815 11.4155 20 11.7016 20 12C20 12.2984 19.8815 12.5845 19.6705 12.7955C19.4595 13.0065 19.1734 13.125 18.875 13.125ZM14.375 18.375H10.625C10.3266 18.375 10.0405 18.2565 9.8295 18.0455C9.61853 17.8345 9.5 17.5484 9.5 17.25C9.5 16.9516 9.61853 16.6655 9.8295 16.4545C10.0405 16.2435 10.3266 16.125 10.625 16.125H14.375C14.6734 16.125 14.9595 16.2435 15.1705 16.4545C15.3815 16.6655 15.5 16.9516 15.5 17.25C15.5 17.5484 15.3815 17.8345 15.1705 18.0455C14.9595 18.2565 14.6734 18.375 14.375 18.375Z"
                      class="fill-Black dark:fill-[#667085]"
                    ></path>
                  </g>
                </svg>
                <span className="text-sm text-gray-600 ">
                  Filter by Location
                </span>
              </div>
              <ChevronDown
                className={`size-[16px] transition-transform duration-200 ${
                  showMainDropdown ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>

            {/* Main Dropdown Content */}
            {showMainDropdown && (
              <div className=" mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg  p-4">
                {/* Step 1: Country Selection */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    1. Select County
                  </label>
                  <div className="relative flex-col  flex items-center justify-center gap-3 w-full">
                    <button
                      type="button"
                      onClick={() =>
                        setShowCountryDropdown(!showCountryDropdown)
                      }
                      className="flex items-center justify-between px-3 py-2 border border-gray-300 rounded-lg bg-white w-full"
                    >
                      <span className="text-sm">
                        {selectedCountry || "Choose County "}
                      </span>
                      <ChevronDown
                        className={`size-[16px] transition-transform duration-200 ${
                          showCountryDropdown ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </button>

                    {showCountryDropdown && (
                      <div className=" mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-40 max-h-[200px] overflow-hidden">
                        <div className="p-2 border-b">
                          <input
                            type="text"
                            placeholder="Search counties..."
                            value={countrySearch}
                            onChange={(e) => setCountrySearch(e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                          />
                        </div>
                        <div className="max-h-[150px] overflow-y-auto">
                          {loading.countries ? (
                            <div className="px-3 py-2 text-sm text-gray-500 flex items-center">
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500 mr-2"></div>
                              Loading countries...
                            </div>
                          ) : (
                            filteredCountries.map((country, index) => (
                              <div
                                key={index}
                                onClick={() => handleCountrySelect(country)}
                                className="px-3 py-2 text-sm hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                              >
                                {country}
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Step 2: State Selection */}
                {selectedCountry && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      2. Select State
                    </label>
                    <div className="relative w-full flex items-center justify-center gap-3 flex-col">
                      <button
                        type="button"
                        onClick={() => setShowStateDropdown(!showStateDropdown)}
                        className="flex items-center justify-between px-3 py-2 border border-gray-300 rounded-lg bg-white w-full"
                        disabled={loading.states}
                      >
                        <span className="text-sm">
                          {selectedState || "Choose State"}
                        </span>
                        <ChevronDown
                          className={`size-[16px] transition-transform duration-200 ${
                            showStateDropdown ? "rotate-180" : "rotate-0"
                          }`}
                        />
                      </button>

                      {showStateDropdown && (
                        <div className=" mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-40 max-h-[200px] overflow-hidden">
                          <div className="p-2 border-b">
                            <input
                              type="text"
                              placeholder="Search states..."
                              value={stateSearch}
                              onChange={(e) => setStateSearch(e.target.value)}
                              className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                          </div>
                          <div className="max-h-[150px] overflow-y-auto">
                            {loading.states ? (
                              <div className="px-3 py-2 text-sm text-gray-500 flex items-center">
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500 mr-2"></div>
                                Loading states...
                              </div>
                            ) : (
                              filteredStates.map((state, index) => (
                                <div
                                  key={index}
                                  onClick={() => handleStateSelect(state)}
                                  className="px-3 py-2 text-sm hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                                >
                                  {state}
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 3: City Selection */}
                {selectedState && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      3. Select City
                    </label>
                    <div className="relative w-full flex items-center justify-center gap-3 flex-col">
                      <button
                        type="button"
                        onClick={() => setShowCityDropdown(!showCityDropdown)}
                        className="flex items-center justify-between px-3 py-2 border border-gray-300 rounded-lg bg-white w-full"
                        disabled={loading.cities}
                      >
                        <span className="text-sm">
                          {selectedCity || "Choose City"}
                        </span>
                        <ChevronDown
                          className={`size-[16px] transition-transform duration-200 ${
                            showCityDropdown ? "rotate-180" : "rotate-0"
                          }`}
                        />
                      </button>

                      {showCityDropdown && (
                        <div className=" mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-40 max-h-[200px] overflow-hidden">
                          <div className="p-2 border-b">
                            <input
                              type="text"
                              placeholder="Search cities..."
                              value={citySearch}
                              onChange={(e) => setCitySearch(e.target.value)}
                              className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                          </div>
                          <div className="max-h-[150px] overflow-y-auto">
                            {loading.cities ? (
                              <div className="px-3 py-2 text-sm text-gray-500 flex items-center">
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500 mr-2"></div>
                                Loading cities...
                              </div>
                            ) : (
                              filteredCities.map((city, index) => (
                                <div
                                  key={index}
                                  onClick={() => handleCitySelect(city)}
                                  className="px-3 py-2 text-sm hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                                >
                                  {city}
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 4: Zip Code Selection */}
                {selectedCity && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      4. Select Zip Code
                    </label>
                    <div className="relative w-full flex items-center justify-center gap-3 flex-col">
                      <button
                        type="button"
                        onClick={() => setShowZipDropdown(!showZipDropdown)}
                        className="flex items-center justify-between px-3 py-2 border border-gray-300 rounded-lg bg-white w-full"
                        disabled={loading.zips}
                      >
                        <span className="text-sm">Choose Zip Code</span>
                        <ChevronDown
                          className={`size-[16px] transition-transform duration-200 ${
                            showZipDropdown ? "rotate-180" : "rotate-0"
                          }`}
                        />
                      </button>

                      {showZipDropdown && (
                        <div className="mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-40 max-h-[200px] overflow-hidden">
                          <div className="p-2 border-b">
                            <input
                              type="text"
                              placeholder="Search zip codes..."
                              value={zipSearch}
                              onChange={(e) => setZipSearch(e.target.value)}
                              className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                          </div>
                          <div className="max-h-[150px] overflow-y-auto">
                            {loading.zips ? (
                              <div className="px-3 py-2 text-sm text-gray-500 flex items-center">
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500 mr-2"></div>
                                Loading zip codes...
                              </div>
                            ) : (
                              filteredZipCodes.map((zip, index) => (
                                <div
                                  key={index}
                                  onClick={() => handleZipSelect(zip)}
                                  className="px-3 py-2 text-sm hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                                >
                                  {zip}
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Selected Locations Display */}
      <div className="w-full flex items-end justify-between mt-[20px]">
        <div className="text-sm text-gray-600 flex flex-col items-start w-full max-h-[295px] overflow-y-auto">
          <h3 className="forteen_six_hundred">Selected locations:</h3>
          <div className="flex flex-col gap-2 mt-2 w-full">
            {selectedLocations.length > 0 ? (
              selectedLocations.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-gray-50 rounded-md px-3 py-2 border border-gray-200"
                >
                  <div>
                    <span className="forteen_four_hundred text-[#344054]">
                      {item.displayName}
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeLocation(index);
                    }}
                    className="text-gray-400 hover:text-gray-600 ml-2"
                  >
                    ×
                  </button>
                </div>
              ))
            ) : (
              <p className="forteen_four_hundred">No locations selected</p>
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

export default Location;
