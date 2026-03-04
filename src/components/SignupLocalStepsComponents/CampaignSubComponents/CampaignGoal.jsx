import React, { useEffect } from "react";
import { useState } from "react";
import Image from "next/image";
import Info from "@/components/CommonComponents/Info";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { CampaignGoalCard } from "../../../data/data";
import InfoCard from "@/components/CommonComponents/InfoCard";
import { useRouter } from "next/router";

const CampaignGoal = ({
  campaignGoal,
  values,
  setFieldValue,
  isStrategyCreated,
  errors,
  touched,
  formData,
}) => {
  const [campaignSelectedCard, setCampaignSelectedCard] = useState(
    formData.campaign?.campaignGoal || ""
  );
  const [expandedCard, setExpandedCard] = useState(null);
  const [infoCardVisible, setInfoCardVisible] = useState(false);
  const [infoCardContent, setInfoCardContent] = useState({
    message: "",
    buttonText: "",
    isDanger: false,
  });
  const router = useRouter();

  const handleExpand = (offer) => {
    setExpandedCard(expandedCard === offer ? null : offer);
  };

  const handleInfoCardClick = () => {
    window.open("/dashboard?faqOnly=true", "_blank", "noopener,noreferrer");
  };
  const campaignHandleCardClick = (offer) => {
    setCampaignSelectedCard(offer);
    setFieldValue("campaignGoal", offer);

    setInfoCardVisible(false);

    if (offer === "Retarget my website visitors on TV") {
      setInfoCardVisible(true);
      setInfoCardContent({
        message:
          "This campaign helps you reach previous website visitors through TV ads.",
        buttonText: "Learn More",
        isDanger: false,
      });
    }
  };

  useEffect(() => {
    campaignHandleCardClick(campaignGoal);

    // ✅ If strategy is not created AND compaignGoal matches, expand the nested card
    if (
      !isStrategyCreated &&
      (campaignGoal === "Drive new website traffic" ||
        campaignGoal === "Drive new website traffic 1")
    ) {
      // ✅ Set the expanded card automatically
      setExpandedCard("Drive new website traffic");
    }
  }, [campaignGoal, isStrategyCreated]);
  return (
    <div className="w-full">
      {/* Campaign goal */}
      <div className="w-full flex items-start flex-col justify-center gap-[14px]">
        <div className="">
          <Info title="Campaign goal" />
        </div>
        <div className="w-full flex items-center flex-col justify-center gap-[14px]">
          {CampaignGoalCard.map((goal) => (
            <div
              key={goal.offer}
              className={`border border-borderColor sm:px-[25px] px-[12px] sm:py-[35px] py-[15px] w-full rounded-lg cursor-pointer flex flex-col justify-between items-start transition-all relative duration-300 ${
                campaignSelectedCard === goal.offer ||
                campaignGoal === goal.offer
                  ? "border-blue-500 bg-white"
                  : "border-gray-300 bg-white"
              }`}
              onClick={() => {
                if (goal.nested) {
                  handleExpand(goal.offer);
                } else {
                  campaignHandleCardClick(goal.offer);
                }
              }}
              style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
            >
              <div className="flex items-start w-full sm:gap-[12px] gap-[5px] justify-start">
                <Image
                  src={goal.src}
                  alt=""
                  width={20}
                  height={20}
                  className="sm:size-[70px] size-[50px]"
                />
                <div className="flex flex-col w-full items-start gap-[3px] justify-start">
                  <div
                    className={`flex justify-between w-full transition-all duration-300 ${
                      campaignSelectedCard === goal.offer
                        ? "text-[#10213C]"
                        : "text-[#667085]"
                    }`}
                  >
                    <h3 className="sm:text-[14px] text-[12px] font-semibold">
                      {goal.offer}
                    </h3>
                    {!goal.nested && (
                      <div
                        className={`flex items-center justify-center sm:size-[24px] size-[16px] rounded-full border border-solid transition-all duration-300 absolute top-[12px] right-[12px] ${
                          campaignSelectedCard === goal.offer
                            ? "border-blue-500 bg-blue-500"
                            : "border-[#D0D5DD] bg-white"
                        }`}
                      >
                        <Image
                          src="/img/check.png"
                          alt=""
                          width={20}
                          height={20}
                          className=""
                        />
                      </div>
                    )}
                    {goal.nested && (
                      <button
                        type="button"
                        className="ml-2 absolute top-[14px] right-[14px]"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleExpand(goal.offer);
                        }}
                      >
                        {expandedCard === goal.offer ? (
                          <FaChevronUp className="text-bgFocusBlue sm:w-[17px] w-[12px]" />
                        ) : (
                          <FaChevronDown className="text-textColor sm:w-[17px] w-[12px]" />
                        )}
                      </button>
                    )}
                  </div>
                  <p className="sm:text-[14px] text-[12px] text-[#667085]">
                    {goal.details}
                  </p>
                </div>
              </div>

              {/* Nested Cards - Only render when expanded */}
              {expandedCard === goal.offer && goal.nested && (
                <div className="mt-4 sm:pl-8 w-full flex sm:flex-row flex-col items-center gap-2">
                  {goal.nested.map((nested) => (
                    <div
                      key={nested.offer}
                      className={`border sm:px-[25px] px-[12px] sm:py-[35px] py-[15px] w-full rounded-lg cursor-pointer flex flex-col justify-between items-start transition-all relative duration-300 ${
                        campaignSelectedCard === nested.offer
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-300 bg-white"
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        campaignHandleCardClick(nested.offer);
                      }}
                      style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                    >
                      <div className="flex items-start w-full gap-[10px] justify-start">
                        <Image
                          src={nested.src}
                          alt=""
                          width={20}
                          height={20}
                          className="size-[45px]"
                        />
                        <div className="flex flex-col w-full items-start gap-[3px] justify-start">
                          <div
                            className={`flex justify-between w-full transition-all duration-300 ${
                              campaignSelectedCard === nested.offer
                                ? "text-[#10213C]"
                                : "text-[#667085]"
                            }`}
                          >
                            <p className="sm:text-[14px] text-[12px] font-semibold">
                              {nested.offer}
                            </p>
                            <div
                              className={`flex items-center justify-center sm:size-[24px] size-[18px] rounded-full border border-solid transition-all duration-300 absolute top-[12px] right-[12px] ${
                                campaignSelectedCard === nested.offer
                                  ? "border-blue-500 bg-blue-500"
                                  : "border-[#D0D5DD] bg-white"
                              }`}
                            >
                              <Image
                                src="/img/check.png"
                                alt=""
                                width={20}
                                height={20}
                                className=""
                              />
                            </div>
                          </div>
                          <p className="sm:text-[14px] text-[12px] text-[#667085]">
                            {nested.details}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        {errors.campaignGoal && touched.campaignGoal && (
          <p className="text-red-500 text-sm">{errors.campaignGoal}</p>
        )}
      </div>
      {infoCardVisible && (
        <InfoCard
          onButtonClick={handleInfoCardClick}
          message={infoCardContent.message}
          buttonText={infoCardContent.buttonText}
          isDanger={infoCardContent.isDanger}
        />
      )}
    </div>
  );
};

export default CampaignGoal;
