"use client";

import { useState } from "react";
import Image from "next/image";
import TeevdMainHeading from "@/components/CompleteRegistrationComponents/TeevdMainHeading";
import CommonButton from "./CommonButton";
import { useFormik } from "formik";
import { CampaignGoalSchema } from "@/schemas";
import { successMessagesEnums } from "@/enums/successMessages.enum";
import { ChevronDown } from "lucide-react";

const CampaignGoal = ({
  onSave,
  onCancel,
  formDataHandler,
  formData,
  hadleSubmitData,
  isLoading,
}) => {
  const cards = [
    {
      id: 0,
      title: "Build awareness",
      description: "Reach as many different users as possible.",
      src: "/img/awareness1.png",
      recommended: false,
    },
    {
      id: 1,
      title: "Drive new website traffic",
      description: "Increase website visitors thanks to my TV ads.",
      src: "/img/trafic1.png",
      recommended: true,
      nested: [
        {
          id: "1a",
          title: "Drive new website traffic",
          description: "TV retargeted web visitors convert 3X more on average",
          src: "/img/traffic.svg",
        },
        {
          id: "1b",
          title: "Drive new website traffic 1",
          description: "TV retargeted web visitors convert 3X more on average.",
          src: "/img/traffic2.svg",
        },
      ],
    },
    {
      id: 2,
      title: "Retarget my website visitors on TV",
      description: "TV retargeted web visitors convert 3X more on average.",
      src: "/img/visitor1.png",
      recommended: false,
    },
  ];

  const formik = useFormik({
    initialValues: {
      selectedCard: formData.CampaignGoal?.selectedCard || "",
    },
    validationSchema: CampaignGoalSchema,
    enableReinitialize: true,
    onSubmit: (values) => {
      hadleSubmitData(
        onSave,
        values.selectedCard,
        successMessagesEnums.Auth.REGISTER.infoAdded,
        successMessagesEnums.Auth.REGISTER.campaignGoal
      );
    },
  });

  const { values, errors, touched, handleSubmit, setFieldValue } = formik;
  const [expanded, setExpanded] = useState(null);

  return (
    <div className="sm:p-6 p-2 bg-gray-50 min-h-screen">
      <div className="max-w-[980px] w-full mx-auto flex items-center justify-center flex-col mt-6">
        <TeevdMainHeading
          onCancel={onCancel}
          headeing="Do you have a creative ready for TV?"
          text="Any video file that you used to promote your business is fine! And if you don't already, we will help!"
        />

        <form
          onSubmit={handleSubmit}
          className="w-full flex items-center bg-white rounded-[10px] justify-center flex-col"
          style={{ boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)" }}
        >
          <div className="w-full mx-auto flex items-start px-[14px] sm:py-[36px] py-[20px] justify-center flex-col gap-[6px]">
            <div className="flex gap-4 w-full flex-wrap">
              {cards.map((card) => (
                <div className="" key={card.id}>
                  {/* Parent Card */}
                  <div
                    className={`flex relative items-start gap-[8px] sm:h-[177px] h-auto sm:max-w-[295px] w-full p-4 border-[2px] rounded-lg cursor-pointer transition-all flex-col duration-300 hover:shadow-md ${
                      values.selectedCard === card.title ||
                      expanded === card.title
                        ? "border-blue-500 bg-[#F6F7FE]"
                        : "border-[#eef3f9f0] bg-white"
                    }`}
                    onClick={() => {
                      if (card.recommended && card.nested) {
                        // Always clear previous selection when opening recommended card
                        setFieldValue("selectedCard", "");
                        setExpanded(
                          expanded === card.title ? null : card.title
                        );
                      } else {
                        // Select this card and close any expanded recommended options
                        setFieldValue("selectedCard", card.title);
                        setExpanded(null);
                      }
                    }}
                  >
                    <div className="flex-shrink-0">
                      <Image
                        src={card.src}
                        alt="Icon"
                        width={40}
                        height={40}
                        className="size-[70px]"
                      />
                    </div>
                    <div className="flex items-center justify-between w-full">
                      <div className="flex flex-col">
                        <h3
                          className={`text-[14px] font-semibold ${
                            values.selectedCard === card.title
                              ? "text-subheadingColor"
                              : "text-textColor"
                          }`}
                        >
                          {card.title}
                        </h3>
                        <p className="text-[14px] text-textColor">
                          {card.description}
                        </p>
                      </div>

                      {card.recommended ? (
                        <div className="flex items-center absolute top-[10px] right-[10px]">
                          <ChevronDown
                            className={`w-5 h-5 transition-transform duration-300 ${
                              expanded === card.title ? "rotate-180" : ""
                            }`}
                          />
                        </div>
                      ) : (
                        <div
                          className={`flex items-center justify-center w-[22px] h-[22px] rounded-full border absolute top-[10px] right-[10px] ${
                            values.selectedCard === card.title
                              ? "border-blue-500 bg-blue-500"
                              : "border-gray-300 bg-white"
                          }`}
                        >
                          {values.selectedCard === card.title && (
                            <Image
                              src="/img/check.png"
                              alt="Check"
                              width={16}
                              height={16}
                              className="w-4 h-4"
                            />
                          )}
                        </div>
                      )}

                      {card.recommended && (
                        <div className="flex items-center absolute top-[10px] right-[50px] justify-center px-[14px] py-[4px] border border-headingColor rounded-full">
                          <span className="text-headingColor text-[12px] font-semibold">
                            Recommended
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {cards.map((card) => (
              <div className="" key={card.id}>
                {/* Nested Cards */}
                {expanded === card.title && card.nested && (
                  <div className="flex flex-col sm:flex-row gap-4 mt-2 ml-4">
                    {card.nested.map((nested) => (
                      <div
                        key={nested.id}
                        className={`flex relative items-start gap-[8px] sm:h-[160px] h-auto sm:max-w-[275px] w-full p-4 border-[2px] rounded-lg cursor-pointer transition-all flex-col duration-300 hover:shadow-md ${
                          values.selectedCard === nested.title
                            ? "border-blue-500 bg-[#F6F7FE]"
                            : "border-[#eef3f9f0] bg-white"
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setFieldValue("selectedCard", nested.title);
                        }}
                      >
                        <div className="flex-shrink-0">
                          <Image
                            src={nested.src}
                            alt="Icon"
                            width={40}
                            height={40}
                            className="size-[60px]"
                          />
                        </div>
                        <div className="flex flex-col">
                          <h3 className="text-[14px] font-semibold text-subheadingColor">
                            {nested.title}
                          </h3>
                          <p className="text-[14px] text-textColor">
                            {nested.description}
                          </p>
                        </div>

                        <div
                          className={`flex items-center justify-center sm:size-[24px] size-[18px] rounded-full border border-solid transition-all duration-300 absolute top-[12px] right-[12px] ${
                            values.selectedCard === nested.title
                              ? "border-blue-500 bg-blue-500"
                              : "border-[#D0D5DD] bg-white"
                          }`}
                        >
                          {values.selectedCard === nested.title && (
                            <Image
                              src="/img/check.png"
                              alt="Check"
                              width={16}
                              height={16}
                              className="w-4 h-4"
                            />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {errors.selectedCard && touched.selectedCard && (
              <p className="error_text">{errors.selectedCard}</p>
            )}
          </div>

          <CommonButton
            onCancel={onCancel}
            isLoading={isLoading}
            disabled={isLoading}
          />
        </form>
      </div>
    </div>
  );
};

export default CampaignGoal;
