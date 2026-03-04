import { useState } from "react";
import Image from "next/image";
import TeevdMainHeading from "@/components/CompleteRegistrationComponents/TeevdMainHeading";
import Dropdown from "../CommonComponents/DropdownComp";
import CommonButton from "./CommonButton";
import { useFormik } from "formik";
import { CompanyInformationSchema } from "@/schemas";
import { register } from "@/api/auth/auth";
import { successMessagesEnums } from "@/enums/successMessages.enum";

const CompanyInformation = ({
  onSave,
  onCancel,
  formDataHandler,
  formData,
  hadleSubmitData,
  isLoading,
}) => {
  const [selectedCard, setSelectedCard] = useState(
    formData.CompanyInformation?.youAre || ""
  );
  const [selectedPeople, setSelectedPeople] = useState("");

  const peopleOptions = ["0-1", "2-10", "11-50", "51-200", "201-500", "500+"];

  const cards = [
    {
      id: 1,
      src: "/img/brand1.png",
      offer: "A Brand",
      details: "You will run ads for your brand/company",
    },
    {
      id: 2,
      src: "/img/agency1.png",
      offer: "An Agency",
      details: "You will run ads on behalf of your clients",
    },
  ];

  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldTouched,
    resetForm,
    isValid,
    setFieldValue,
  } = useFormik({
    initialValues: {
      companyName: formData.CompanyInformation?.companyName || "",
      companyWebsite: formData.CompanyInformation?.companyWebsite || "",
      numberOfPeople: formData.CompanyInformation?.numberOfPeople || "",
      youAre: formData.CompanyInformation?.youAre || "",
    },
    validationSchema: CompanyInformationSchema,
    validateOnBlur: true, // Enable validation on blur
    validateOnChange: true,
    onSubmit: async (value, action) => {
      hadleSubmitData(
        onSave,
        value,
        successMessagesEnums.Auth.REGISTER.infoAdded,
        successMessagesEnums.Auth.REGISTER.companyText
      );
    },
  });

  const handleCardClick = (offer) => {
    setSelectedCard(offer);
    setFieldValue("youAre", cards.find((card) => card.offer === offer).offer);
  };
  return (
    <>
      <div className="sm:p-6 p-2 bg-gray-50 min-h-screen">
        <div className="max-w-[980px] w-full mx-auto flex items-center justify-center flex-col mt-6">
          <TeevdMainHeading
            onCancel={onCancel}
            headeing="Tell us about your company"
            text="Add proper data to minimize errors and streamline processes."
          />
          <div
            className="w-full flex items-center bg-white rounded-[10px] justify-center flex-col"
            style={{ boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)" }}
          >
            <form onSubmit={handleSubmit} className="w-full mx-auto ">
              <div className="flex items-center sm:px-[34px] px-[14px] sm:py-[36px] py-[20px] justify-center flex-col gap-[20px] sm:gap-[32px]">
                {/* First field row */}
                <div className="w-full flex flex-col sm:flex-row gap-[15px]">
                  <div className="basic_information_Input_feilds w-full">
                    <div className="w-full items-start justify-start flex flex-col gap-[6px]">
                      <label
                        htmlFor="companyName"
                        className="text-sm font-medium text-[#344054]"
                      >
                        Company name
                      </label>
                      <input
                        type="text"
                        id="companyName"
                        name="companyName"
                        placeholder="Enter company name"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={values.companyName}
                        className={`w-full py-[10px] mt-[4px] px-[13px] text-sm font-medium outline-none border rounded-[9px] focus:border-[2px] focus:ring-bgFocusBlue  focus:border-bgFocusBlue ${
                          errors.companyName && touched.companyName
                            ? "border-red-600"
                            : "border-borderColor"
                        }`}
                        style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                      />
                      {errors.companyName && touched.companyName && (
                        <p className="error_text">{errors.companyName}</p>
                      )}
                    </div>
                  </div>
                  <div className="basic_information_Input_feilds w-full">
                    <div className="w-full items-start justify-start flex flex-col gap-[6px] relative">
                      <label
                        htmlFor="companyWebsite"
                        className="text-sm font-medium text-[#344054]"
                      >
                        Company website
                      </label>
                      <input
                        type="text"
                        id="companyWebsite"
                        name="companyWebsite"
                        placeholder="Enter company website"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={values.companyWebsite}
                        className={`w-full py-[10px] mt-[4px]  px-[13px] text-sm font-medium outline-none border rounded-[9px] focus:border-[2px] focus:ring-bgFocusBlue focus:border-bgFocusBlue ${
                          errors.companyWebsite && touched.companyWebsite
                            ? "border-red-600"
                            : "border-borderColor"
                        }`}
                        style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                      />
                      {errors.companyWebsite && touched.companyWebsite && (
                        <p className="error_text">{errors.companyWebsite}</p>
                      )}
                    </div>
                  </div>
                </div>
                {/* Second field row */}
                <div className="w-full flex flex-col gap-[5px]">
                  <div className="w-full flex flex-col gap-[5px]">
                    <Dropdown
                      label="How many people working here?"
                      placeholder="Select number of people"
                      options={peopleOptions.map(
                        (option) => `${option} employees`
                      )}
                      selectedValue={
                        values.numberOfPeople
                          ? `${values.numberOfPeople} employees`
                          : ""
                      }
                      onSelect={(value) => {
                        const formattedValue = value.replace(" employees", "");
                        setSelectedPeople(formattedValue);
                        setFieldValue("numberOfPeople", formattedValue);
                      }}
                      className={`${
                        errors.numberOfPeople && touched.numberOfPeople
                          ? "border-red-600"
                          : "border-borderColor"
                      }`}
                    />
                    {errors.numberOfPeople && touched.numberOfPeople && (
                      <p className="error_text">{errors.numberOfPeople}</p>
                    )}
                  </div>
                </div>
                {/* Third row */}
                <div className="basic_information_Input_feilds w-full">
                  <label
                    htmlFor="lastName"
                    className="text-sm font-medium text-[#344054] "
                  >
                    You Are
                  </label>
                  <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-[14px]">
                    {cards.map((card) => (
                      <div
                        key={card.id}
                        className={`border  p-[20px] sm:p-[25px] w-full rounded-lg cursor-pointer flex flex-col justify-between items-start transition-all relative duration-300
                     ${
                       selectedCard === card.offer
                         ? "border-bgBlue bg-[#F6F7FE]"
                         : "border-borderColor bg-white"
                     }
                   `}
                        onClick={() => handleCardClick(card.offer)}
                      >
                        <div className="flex items-start w-full gap-[5px] justify-start">
                          <div className="rounded-[4px] flex items-center justify-center bg-[#EBEEF4] w-[50px] sm:w-[60px] h-[50px] sm:h-[60px]">
                            <Image
                              src={card.src}
                              alt=""
                              width={20}
                              height={20}
                              className="w-[38px] h-[38px]"
                            />
                          </div>
                          <div className="flex flex-col w-full items-start gap-[3px] justify-start">
                            <div
                              className={`flex justify-between w-full mt-[7px] transition-all duration-300
                             ${
                               selectedCard === card.offer
                                 ? "text-[#10213C]"
                                 : "text-[#10213C]"
                             }
                           `}
                            >
                              <p className="text-sm font-semibold">
                                {card.offer}
                              </p>
                              <div
                                className={`flex items-center justify-center w-[20px] sm:w-[24px] h-[20px] sm:h-[24px] rounded-full border border-solid transition-all duration-300 absolute top-[12px] right-[12px]
                               ${
                                 selectedCard === card.offer
                                   ? "border-blue-500 bg-blue-500"
                                   : "border-[#D0D5DD] bg-white"
                               }
                             `}
                              >
                                <Image
                                  src="/img/check.png"
                                  alt=""
                                  width={20}
                                  height={20}
                                />
                              </div>
                            </div>
                            <p className="text-sm text-[#667085]">
                              {card.details}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {errors.youAre && touched.youAre && (
                    <p className="error_text">{errors.youAre}</p>
                  )}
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

export default CompanyInformation;
