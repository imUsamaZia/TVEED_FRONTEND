import { useState } from "react";
import Image from "next/image";
import TeevdMainHeading from "@/components/CompleteRegistrationComponents/TeevdMainHeading";
import Dropdown from "../CommonComponents/DropdownComp";
import CommonButton from "./CommonButton";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { useFormik } from "formik";
import { BasicInformationSchema } from "@/schemas";
import Cookies from "js-cookie";
import { register } from "@/api/auth/auth";
import { successMessagesEnums } from "@/enums/successMessages.enum";
import { parsePhoneNumberFromString } from "libphonenumber-js";
const BasicInformation = ({
  onSave,
  onCancel,
  formDataHandler,
  formData,
  hadleSubmitData,
  isLoading,
}) => {
  const userData = JSON.parse(Cookies.get("TeevdData"));
  const [selectedCountry, setSelectedCountry] = useState("us");

  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldTouched,
  } = useFormik({
    initialValues: {
      firstName:
        formData.BasicInformation?.firstName || userData.firstName || "",
      lastName:
        formData.BasicInformation?.lastName || "" || userData.lastName || "",
      jobTitle: formData.BasicInformation?.jobTitle || "",
      phoneNumber: formData.BasicInformation?.phoneNumber || "",
    },
    validationSchema: BasicInformationSchema,
    validateOnBlur: true,
    validateOnChange: true,

    onSubmit: async (value, action) => {
      let formattedPhoneNumber = value.phoneNumber;

      // ✅ Convert to E.164 format using libphonenumber-js
      const parsedPhone = parsePhoneNumberFromString(`+${value.phoneNumber}`);
      if (parsedPhone && parsedPhone.isValid()) {
        formattedPhoneNumber = parsedPhone.number; // Example: +19285557874
      } else {
        formattedPhoneNumber = `+${value.phoneNumber.replace(/\D/g, "")}`; 
      }

      hadleSubmitData(
        onSave,
        {
          ...value,
          phoneNumber: formattedPhoneNumber,
        },
        successMessagesEnums.Auth.REGISTER.infoAdded,
        successMessagesEnums.Auth.REGISTER.basicText
      );

      formDataHandler("BasicInformation", {
        ...value,
        phoneNumber: formattedPhoneNumber,
      });
    },
  });

  return (
    <>
      <div className="sm:p-6 p-2 bg-gray-50 min-h-screen">
        <div className="max-w-[980px] w-full mx-auto flex items-center justify-center flex-col mt-6">
          <TeevdMainHeading
            onCancel={onCancel}
            headeing="Tell us about yourself"
            text="This information is collected to better understand and serve your business."
          />
          <div
            className="w-full flex items-center bg-white rounded-[10px] justify-center flex-col"
            style={{ boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)" }}
          >
            <form onSubmit={handleSubmit} className="w-full mx-auto">
              <div className=" flex items-center sm:px-[34px] px-[14px] sm:py-[36px] py-[20px] justify-center flex-col sm:gap-[32px] gap-[17px]">
                {/* First row: First and last name */}
                <div className="w-full flex flex-col md:flex-row gap-[15px]">
                  <div className="basic_information_Input_feilds w-full">
                    <div className="w-full items-start justify-start flex flex-col gap-[6px]">
                      <label htmlFor="firstName" className="label">
                        First name
                      </label>
                      <input
                        id="firstName"
                        type="text"
                        name="firstName"
                        placeholder="First name"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={values.firstName}
                        className={`w-full py-[10px] px-[13px] sm:mt-[4px] mt-0 text-sm font-medium outline-none border border-borderColor rounded-[9px] focus:border-[2px] focus:ring-bgFocusBlue focus:border-bgFocusBlue ${
                          errors.firstName && touched.firstName
                            ? "border-red-600"
                            : "border-[#64748b]"
                        }`}
                        style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                      />
                      {errors.firstName && touched.firstName && (
                        <p className="error_text">{errors.firstName}</p>
                      )}
                    </div>
                  </div>
                  <div className="basic_information_Input_feilds w-full">
                    <div className="w-full items-start justify-start flex flex-col gap-[6px]">
                      <label htmlFor="lastName" className="label">
                        Last name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        placeholder="Enter last name"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={values.lastName}
                        className={`w-full py-[10px]  sm:mt-[4px] mt-0 px-[13px] text-sm font-medium outline-none border  rounded-[9px] focus:border-[2px] focus:ring-bgFocusBlue focus:border-bgFocusBlue ${
                          errors.lastName && touched.lastName
                            ? "border-red-600"
                            : "border-borderColor"
                        }`}
                        style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                      />
                      {errors.lastName && touched.lastName && (
                        <p className="error_text">{errors.lastName}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Second row: Job title and phone number */}
                <div className="w-full flex flex-col md:flex-row gap-[15px]">
                  <div className="w-full flex flex-col gap-1">
                    <label htmlFor="jobTitle" className="label">
                      Job title
                    </label>
                    <input
                      type="text"
                      id="jobTitle"
                      placeholder="Enter job title"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.jobTitle}
                      className={`w-full py-[10px]  sm:mt-[4px] mt-0 px-[13px] text-sm font-medium outline-none border  rounded-[9px] focus:border-[2px] focus:ring-bgFocusBlue focus:border-bgFocusBlue ${
                        errors.jobTitle && touched.jobTitle
                          ? "border-red-600"
                          : "border-borderColor"
                      }`}
                      style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                    />
                    {errors.jobTitle && touched.jobTitle && (
                      <p className="error_text">{errors.jobTitle}</p>
                    )}
                  </div>

                  <div className="basic_information_Input_feilds w-full">
                    <div className="w-full items-start justify-start flex flex-col gap-[6px] mt-[4px]">
                      <label htmlFor="phone-number" className="label">
                        Phone number
                      </label>
                      <PhoneInput
                        country={selectedCountry}
                        onlyCountries={["us"]}
                        value={values.phoneNumber}
                        onChange={(phone, { countryCode }) => {
                          handleChange({
                            target: { name: "phoneNumber", value: phone },
                          });
                          setSelectedCountry(countryCode);
                        }}
                        onBlur={() => setFieldTouched("phoneNumber", true)}
                        inputClass={`!h-[40px] !w-full !text-sm !font-medium !border !rounded-[9px] focus:!border-[2px] ${
                          errors.phoneNumber && touched.phoneNumber
                            ? "!border-red-600"
                            : "!border-borderColor"
                        }`}
                        containerClass="w-full rounded-[9px]  "
                        flagClass="!w-[26px] !h-[16px] "
                        style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                      />
                      {errors.phoneNumber && touched.phoneNumber && (
                        <p className="error_text">{errors.phoneNumber}</p>
                      )}
                    </div>
                  </div>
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
      </div>
    </>
  );
};

export default BasicInformation;
