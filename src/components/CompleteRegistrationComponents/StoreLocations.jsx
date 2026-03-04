import { useState } from "react";
import TeevdMainHeading from "@/components/CompleteRegistrationComponents/TeevdMainHeading";
import CommonButton from "./CommonButton";
import { useFormik } from "formik";
import PlacesAutocomplete, {
  geocodeByAddress,
  getLatLng,
} from "react-places-autocomplete";

import { AddressSchema } from "@/schemas";
import { successMessagesEnums } from "@/enums/successMessages.enum";

const StoreLocations = ({
  onSave,
  onCancel,
  formDataHandler,
  formData,
  hadleSubmitData,
  isLoading,
}) => {
  const [address, setAddress] = useState(
    formData.StoreLocations?.CompleteAdress || ""
  );
  const [isOptionSelected, setIsOptionSelected] = useState(
    formData.StoreLocations?.CompleteAdress ? true : false
  ); // New state to track selection
  const [locationData, setLocationData] = useState({
    CompleteAdress: formData.StoreLocations?.address || "",
    city: formData.StoreLocations?.city || "",
    state: formData.StoreLocations?.state || "",
    postalCode: formData.StoreLocations?.postalCode || "",
    country: formData.StoreLocations?.country || "",
  });

  const [validationErrors, setValidationErrors] = useState({
    state: "",
    country: "",
    postalCode: "",
  });

  const {
    values,
    errors,
    touched,
    handleBlur,
    handleSubmit,
    isValid,
    setFieldValue,
    setErrors,
  } = useFormik({
    initialValues: {
      searchQuery: formData.StoreLocations?.CompleteAdress || "",
    },
    validationSchema: AddressSchema,
    validateOnBlur: true,
    validateOnChange: true,
    onSubmit: () => {
      if (!isOptionSelected) {
        setErrors({
          searchQuery: "Please select one of the suggested options.",
        });
        return;
      }

      // 🚨 Postal code MUST be exactly 5 digits
      if (!locationData.postalCode || locationData.postalCode.length !== 5) {
        setValidationErrors((prev) => ({
          ...prev,
          postalCode: "Postal code must be exactly 5 characters",
        }));
        return; // ❌ STOP submit
      }

      // If all good → proceed
      hadleSubmitData(
        onSave,
        { ...locationData, address: values?.searchQuery },
        successMessagesEnums.Auth.REGISTER.infoAdded,
        successMessagesEnums.Auth.REGISTER.storeLocations
      );
    },
  });
  const validatePostalCode = (postalCode) => {
    if (!postalCode) return "Postal code is required";
    if (postalCode.length !== 5)
      return "Postal code must be exactly 5 characters";
    return "";
  };

  const handleSelect = async (selectedAddress) => {
    setAddress(selectedAddress);
    setFieldValue("searchQuery", selectedAddress);
    setIsOptionSelected(true);

    try {
      const results = await geocodeByAddress(selectedAddress);
      const addressComponents = results[0].address_components;

      const postalCode = getComponent(addressComponents, "postal_code");

      const trimmedPostal = postalCode ? postalCode.slice(0, 5) : "";

      setLocationData((prev) => ({
        ...prev,
        postalCode: trimmedPostal,
      }));

      const formattedLocation = {
        city: getComponent(addressComponents, "locality"),
        state: getComponent(
          addressComponents,
          "administrative_area_level_1",
          true
        )
          .slice(0, 2)
          .toUpperCase(),
        postalCode: postalCode,
        country: getComponent(addressComponents, "country", true),
        CompleteAdress: selectedAddress,
      };

      // ✅ Validate postal code even if it comes from Google
      const postalError = validatePostalCode(postalCode);
      setValidationErrors((prev) => ({
        ...prev,
        postalCode: postalError,
      }));

      setLocationData(formattedLocation);
    } catch (error) {
      console.error("Error getting location:", error);
    }
  };

  const getComponent = (addressComponents, type, isCode = false) => {
    const component = addressComponents.find((comp) =>
      comp.types.includes(type)
    );
    return component
      ? isCode
        ? component.short_name
        : component.long_name
      : "";
  };

  const handleAddressChange = (value) => {
    setAddress(value);
    setFieldValue("searchQuery", value);
    setIsOptionSelected(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let error = "";

    // Check if user is attempting to type more characters than allowed
    if (name === "state") {
      const upperCaseValue = value.toUpperCase();
      if (upperCaseValue.length > 2) {
        error = "You cannot enter more than 2 characters for state";
      } else if (
        upperCaseValue.length < 2 &&
        e.type === "blur" &&
        upperCaseValue.length > 0
      ) {
        error = "State must be exactly 2 characters";
      }
      setLocationData((prev) => ({
        ...prev,
        [name]: upperCaseValue.slice(0, 2),
      }));
    } else if (name === "country") {
      if (value.length > 2) {
        error = "You cannot enter more than 2 characters for country";
      }
    } else if (name === "postalCode") {
      // Remove non-digits
      const onlyNumbers = value.replace(/\D/g, "");

      // If user is deleting → always allow
      if (onlyNumbers.length <= locationData.postalCode.length) {
        setLocationData((prev) => ({
          ...prev,
          postalCode: onlyNumbers,
        }));
        setValidationErrors((prev) => ({ ...prev, postalCode: "" }));
        return;
      }

      // If user is typing and exceeds 5 → block adding more
      if (onlyNumbers.length > 5) {
        setValidationErrors((prev) => ({
          ...prev,
          postalCode: "Postal code cannot exceed 5 digits",
        }));
        return;
      }

      // Accept the new value
      setLocationData((prev) => ({
        ...prev,
        postalCode: onlyNumbers,
      }));
      setValidationErrors((prev) => ({ ...prev, postalCode: "" }));
    }

    // Set the error message if user attempts to type more characters
    setValidationErrors((prev) => ({
      ...prev,
      [name]: error,
    }));

    // Update the field value only if within limits
    if (!error) {
      setLocationData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };
  return (
    <div className="sm:p-6 p-2 bg-gray-50 min-h-screen">
      <div className="max-w-[980px] w-full mx-auto flex items-center justify-center flex-col mt-6">
        <TeevdMainHeading
          onCancel={onCancel}
          headeing="Where is your store located?"
          text="This will help your campaign deliver your ad only where your store visitors are."
        />
        <form
          onSubmit={handleSubmit}
          className="w-full flex items-center bg-white rounded-[10px] justify-center flex-col"
          style={{ boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)" }}
        >
          <div className="w-full mx-auto flex items-center sm:px-[34px] px-[14px] sm:py-[36px] py-[20px] justify-center flex-col gap-[32px]">
            <div className="w-full mx-auto flex flex-grow min-h-[34vh] flex-col">
              <h2 className="text-[14px] font-medium text-headingColor">
                Where are you located?
              </h2>
              <PlacesAutocomplete
                value={address}
                onChange={handleAddressChange}
                onSelect={handleSelect}
              >
                {({
                  getInputProps,
                  suggestions,
                  getSuggestionItemProps,
                  loading,
                }) => (
                  <div className="relative w-full px-2 focus:outline-none bg-transparent text-[14px] font-medium text-textColor border border-borderColor rounded-lg focus:ring-1 focus:ring-bgBlue focus:border-bgBlue focus:border-[2px]">
                    <input
                      {...getInputProps({
                        placeholder: "Select or type a location",
                        className:
                          "w-full py-[10px] focus:outline-none bg-transparent text-[14px] font-medium text-textColor",
                      })}
                    />
                    {loading && <div>Loading...</div>}
                    {suggestions.length > 0 && (
                      <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg">
                        {suggestions.map((suggestion, index) => {
                          const style = {
                            backgroundColor: suggestion.active
                              ? "#f6f7fe"
                              : "#fff",
                            padding: "10px",
                            cursor: "pointer",
                          };
                          return (
                            <div
                              key={index}
                              {...getSuggestionItemProps(suggestion, { style })}
                            >
                              {suggestion.description}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </PlacesAutocomplete>
              {/* Show validation error when user does not select a suggestion */}
              {errors.searchQuery && touched.searchQuery && (
                <p className="text-red-500 mt-2">{errors.searchQuery}</p>
              )}

              {/* Editable location fields */}
              {
                <div className="p-4  rounded-md w-full mt-4 text-sm">
                  <label className="block text-sm font-medium text-gray-700">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={locationData.city}
                    onChange={handleChange}
                    className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />

                  <label className="block mt-4 text-sm font-medium text-gray-700">
                    State
                  </label>
                  <input
                    type="text"
                    name="state"
                    required
                    value={locationData.state}
                    onChange={handleChange}
                    className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  {validationErrors.state && (
                    <p className="text-red-500 text-xs mt-1">
                      {validationErrors.state}
                    </p>
                  )}

                  <label className="block mt-4 text-sm font-medium text-gray-700">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    name="postalCode"
                    required
                    value={locationData.postalCode}
                    onChange={handleChange}
                    className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  {validationErrors.postalCode && (
                    <p className="text-red-500 text-xs mt-1">
                      {validationErrors.postalCode}
                    </p>
                  )}

                  <label className="block mt-4 text-sm font-medium text-gray-700">
                    Country
                  </label>
                  <input
                    type="text"
                    required
                    name="country"
                    value={locationData.country}
                    onChange={handleChange}
                    className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  {validationErrors.country && (
                    <p className="text-red-500 text-xs mt-1">
                      {validationErrors.country}
                    </p>
                  )}
                </div>
              }
            </div>
          </div>
          <CommonButton
            onCancel={onCancel}
            isLoading={isLoading}
            disabled={isLoading}
          />{" "}
        </form>
      </div>
    </div>
  );
};

export default StoreLocations;
