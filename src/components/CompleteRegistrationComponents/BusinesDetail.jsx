import { useState } from "react";
import Image from "next/image";
import TeevdMainHeading from "@/components/CompleteRegistrationComponents/TeevdMainHeading";
import CommonButton from "./CommonButton";
import { useFormik } from "formik";
import { BusinessDetailSchema } from "@/schemas";
import { successMessagesEnums } from "@/enums/successMessages.enum";
import IndustryDropdown from "./IndustryDropdown";

const BusinesDetail = ({
  onSave,
  onCancel,
  formDataHandler,
  formData,
  hadleSubmitData,
  isLoading,
}) => {
  const cards = [
    {
      id: 1,
      label: "Website",
      image: "/img/website2.png",
    },
    {
      id: 2,
      label: "App",
      image: "/img/phone1.png",
    },
    {
      id: 3,
      label: "Retail Store",
      image: "/img/store1.png",
    },
  ];

  const togglePlatformSelection = (label) => {
    if (values.platform.includes(label)) {
      setFieldValue(
        "platform",
        values.platform.filter((item) => item !== label)
      );
    } else {
      setFieldValue("platform", [...values.platform, label]);
    }
  };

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
      platform: formData.BusinessDetail?.platform || [],
      industry: formData.BusinessDetail?.industry || "",
    },

    validationSchema: BusinessDetailSchema,
    validateOnBlur: true, // Enable validation on blur
    validateOnChange: true,
    onSubmit: async (value, action) => {
      hadleSubmitData(
        onSave,
        value,
        successMessagesEnums.Auth.REGISTER.infoAdded,
        successMessagesEnums.Auth.REGISTER.businessDetails
      );

      formDataHandler("BusinessDetail", value);
    },
  });

  return (
    <div className="sm:p-6 p-2 bg-gray-50 min-h-screen">
      <div className="max-w-[980px] w-full mx-auto flex items-center justify-center flex-col mt-6">
        <TeevdMainHeading
          onCancel={onCancel}
          headeing="Tell us about yourself business"
          text="Which of the following do you have for business?."
        />

        <form
          onSubmit={handleSubmit}
          className="w-full flex items-center bg-white rounded-[10px] justify-center flex-col"
          style={{ boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)" }}
        >
          <div className="w-full mx-auto flex flex-col items-start sm:px-[34px] px-[14px] sm:py-[36px] py-[20px] justify-start">
            {/* First Section */}
            <div className="w-full flex flex-wrap gap-[32px]">
              {cards.map((card) => (
                <div
                  key={card.id}
                  className="flex items-center gap-[12px] justify-center flex-col relative w-full sm:max-w-[184px]"
                >
                  <div
                    onClick={() => togglePlatformSelection(card.label)}
                    className={`flex items-center border rounded-lg w-full h-[112px] cursor-pointer transition-all duration-300 justify-center 
                                        ${
                                          values.platform.includes(card.label)
                                            ? "ring-2 border-bgFocusBlue ring-bgFocusBlue bg-[#F6F7FE]"
                                            : "border-borderColor bg-white"
                                        }`}
                    style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                  >
                    <div
                      className={`flex items-center justify-center w-[22px] h-[22px] rounded-full border transition-all duration-300 absolute top-[10px] right-[10px] 
                                            ${
                                              values.platform.includes(
                                                card.label
                                              )
                                                ? "border-blue-500 bg-blue-500"
                                                : "border-gray-300 bg-white"
                                            }`}
                    >
                      {values.platform.includes(card.label) && (
                        <Image
                          src="/img/check.png"
                          alt="Check"
                          width={16}
                          height={16}
                          className="w-4 h-4"
                        />
                      )}
                    </div>
                    <Image
                      src={card.image}
                      alt={card.label}
                      width={82}
                      height={82}
                      className="w-[82px] transition-all duration-300"
                    />
                  </div>
                  <p
                    className={`font-semibold text-[14px] ${
                      values.platform.includes(card.label)
                        ? "text-headingColor"
                        : "text-textColor"
                    }`}
                  >
                    {card.label}
                  </p>
                </div>
              ))}
            </div>
            {errors.platform && touched.platform && (
              <p className="error_text">{errors.platform}</p>
            )}

            {/* Second Section */}
            <div className="w-full max-w-[100%] mt-[34px]">
              <h2 className="text-lg font-semibold mb-4">
                What is your industry?
              </h2>
              <IndustryDropdown values={values} setFieldValue={setFieldValue} />

              {errors.industry && touched.industry && (
                <p className="error_text mt-[5px]">{errors.industry}</p>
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
  );
};

export default BusinesDetail;
