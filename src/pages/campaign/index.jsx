import React, { useEffect, useState } from "react";
import Campaign from "@/components/SignupLocalStepsComponents/Campaign";
import Summary from "@/components/SignupLocalStepsComponents/Summary";
import Strategy from "@/components/SignupLocalStepsComponents/Strategy";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";

const Index = () => {
  const router = useRouter();
  const { id, campaignId, strategyId } = router.query;
  const [activeMenu, setActiveMenu] = useState(null);
  const [completedSections, setCompletedSections] = useState([]);
  const [StrategyArray, setStrategyArray] = useState([]);
  const [isLoading, setIsLoading] = useState({
    campaign: false,
    strategy: false,
    summary: false,
  });
  const [formData, setFormData] = useState({
    campaign: {},
    strategy: {},
    summary: {},
  });

  const formDataHandler = (section, values) => {
    if (section === "strategy") {
      setStrategyArray((prevArray) => {
        const existingIndex = prevArray.findIndex(
          (strategy) => strategy.id === values.id
        );

        if (existingIndex > -1) {
          const updatedArray = [...prevArray];

          updatedArray[existingIndex] = values; 

          return updatedArray; 
        }

        return [...prevArray, values]; 
      });

      setFormData((prev) => ({
        ...prev,
        strategy: values, 
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [section]: values,
      }));
    }
  };

  const sections = ["campaign", "strategy", "summary"];

  const handleMenuClick = (menu) => {
    const currentIndex = sections.indexOf(menu);
    const prevIndex = currentIndex - 1;

    if (prevIndex < 0 || completedSections.includes(sections[prevIndex])) {
      setActiveMenu(menu);
    }
  };
  const handleCancel = () => {
    if (id) {
      router.back();
    } else {
      if (!id) {
        setActiveMenu(null);
      }
    }
  };

  const handleSave = (menu) => {
    if (!completedSections.includes(menu)) {
      setCompletedSections((prev) => [...prev, menu]);
    }
    setActiveMenu(null);
  };

  const renderButton = (section) => {
    const currentIndex = sections.indexOf(section);
    const prevIndex = currentIndex - 1;

    // Determine if the button should be disabled
    const isDisabled =
      prevIndex >= 0 && !completedSections.includes(sections[prevIndex]);

    return completedSections.includes(section) ? (
      <button
        className={`bg-bgRed text-white sm:size-[41px] size-[31px] rounded-[7px] flex items-center justify-center ${
          activeMenu === section ? "ring-2 ring-bgBlue" : ""
        }`}
        onClick={() => handleMenuClick(section)}
      >
        <img
          src="/img/check.png"
          alt="check"
          width={18}
          height={18}
          className="sm:w-[30px] w-[20px]"
        />
      </button>
    ) : (
      <button
        className={`sm:w-[181px] w-[136px] sm:h-[41px] h-[33px] text-white rounded-[7px] ${
          isDisabled
            ? "bg-gray-300  cursor-not-allowed "
            : "bg-bgBlue cursor-pointer"
        }`}
        onClick={() => !isDisabled && handleMenuClick(section)}
        disabled={isDisabled}
      >
        {section === "summary"
          ? "View Summary"
          : `Create ${section.charAt(0).toUpperCase() + section.slice(1)}`}
      </button>
    );
  };

  const updateSelectedStrategy = (selectedStrategy) => {
    setFormData((prev) => ({
      ...prev,
      strategy: { ...selectedStrategy },
    }));
  };

  useEffect(() => {
    if (id) setActiveMenu("campaign");
  }, [id]);

  // Initialize completed sections from query params so UI stays marked after refresh
  useEffect(() => {
    const completed = [];
    if (id || campaignId) completed.push("campaign");
    if (strategyId) completed.push("strategy");
    setCompletedSections(completed);
  }, [id, campaignId, strategyId]);
  
// useEffect(() => {
//   // ✅ If an id is passed, automatically open the first step (Campaign)
//   if (id) {
//     setActiveMenu("campaign");
//   } else {
//     setActiveMenu(null);
//   }
// }, [id]);

  return (
    <>
      <div className="sm:p-6 p-2 bg-gradient-to-b from-[#F9FAFB] to-[#F0F4FD] min-h-screen">
        <div className=" w-full mx-auto mt-6 flex items-start justify-center">
          {activeMenu === null ? (
            <div className="space-y-4 w-full max-w-[980px] flex items-center justify-center flex-col">
              <div className="flex items-center justify-center flex-col ">
                <h1 className="sm:text-[30px] sm:text-start text-center text-[24px] font-semibold text-headingColor">
                  Create your Campaign
                </h1>
                <p className="text-textColor mb-6 sm:text-[16px] text-[12px] sm:text-start text-center">
                  Create your campaign to get your account ready to run ads
                </p>
              </div>
              {/* Campaign */}
              <div
                className={`flex w-full justify-between items-center px-5 py-5 bg-white shadow-md rounded-lg `}
              >
                <h3
                  className={` sm:text-[24px] text-[20px] text-[#1F2937] font-semibold ${
                    completedSections.includes("campaign") ? "opacity-20" : ""
                  }`}
                >
                  Campaign
                </h3>
                {renderButton("campaign")}
              </div>

              {/* Strategy */}
              <div
                className={`flex w-full justify-between items-center px-5 py-5 bg-white shadow-md rounded-lg `}
              >
                <h3
                  className={`sm:text-[24px] text-[20px] text-[#1F2937] font-semibold ${
                    completedSections.includes("strategy") ? "opacity-20" : ""
                  }`}
                >
                  Strategy
                </h3>
                {renderButton("strategy")}
              </div>

              <div
                className={`flex w-full justify-between items-center px-5 py-5 bg-white shadow-md rounded-lg `}
              >
                <h3
                  className={`sm:text-[24px] text-[20px] text-[#1F2937] font-semibold ${
                    completedSections.includes("summary") ? "opacity-20" : ""
                  }`}
                >
                  Summary
                </h3>
                {renderButton("summary")}
              </div>
            </div>
          ) : (
            <div className="w-full ">
              {activeMenu === "campaign" && (
                <Campaign
                  id={id ||campaignId}
 
                  onSave={() => handleSave("campaign")}
                  onCancel={handleCancel}
                  formDataHandler={formDataHandler}
                  formData={formData}
                  handleMenuClick={setActiveMenu}
                  isLoading={isLoading.campaign}
                  setIsLoading={(value) =>
                    setIsLoading((prev) => ({ ...prev, campaign: value }))
                  }
                />
              )}
              {activeMenu === "strategy" && (
                <Strategy
                  onSave={() => handleSave("strategy")}
                  onCancel={handleCancel}
                  formDataHandler={formDataHandler}
                  formData={formData}
                  StrategyArray={StrategyArray}
                  updateSelectedStrategy={updateSelectedStrategy}
                  setStrategyArray={setStrategyArray}
                  isLoading={isLoading.strategy}
                  setIsLoading={setIsLoading}
                  setActiveMenu={setActiveMenu}
                />
              )}
              {activeMenu === "summary" && (
                <Summary
                  onSave={() => handleSave("summary")}
                  onCancel={handleCancel}
                  formDataHandler={formDataHandler}
                  formData={formData}
                  StrategyArray={StrategyArray}
                  isLoading={isLoading.summary}
                  setIsLoading={setIsLoading}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default dynamic(() => Promise.resolve(Index), { ssr: false });
