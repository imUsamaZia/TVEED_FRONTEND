"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import BasicInformation from "../../components/CompleteRegistrationComponents/BasicInformation";
import CompanyInformation from "../../components/CompleteRegistrationComponents/CompanyInformation";
import OnboardingCall from "../../components/CompleteRegistrationComponents/OnboardingCall";
import BusinesDetail from "../../components/CompleteRegistrationComponents/BusinesDetail";
import StoreLocations from "../../components/CompleteRegistrationComponents/StoreLocations";
import Creative from "../../components/CompleteRegistrationComponents/Creative";
import CampaignGoal from "../../components/CompleteRegistrationComponents/CampaignGoal";
import CompleteRegistrationApis from "../../api/CompleteRegistration/completeRegistration.api";
import { toast } from "react-toastify";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { register } from "@/api/auth/auth";
import { successMessagesEnums } from "@/enums/successMessages.enum";
import useCheckCompletedSections from "@/hooks/useCheckCompletedSections";
import { uploadVideoCreative } from "@/api/Strategy/strategy.api";
import { LoaderCircle } from "lucide-react";
const OnboardingSteps = () => {
  const token = Cookies.get("token");
  const userData = Cookies.get("TeevdData");
  const [parsedUserData, setParsedUserData] = useState({});

  const [expandedSection, setExpandedSection] = useState("information");
  const [activeComponent, setActiveComponent] = useState(null);
  const { user, completedSections, setCompletedSections } =
    useCheckCompletedSections();

  const [isMounted, setIsMounted] = useState(false);

  const [savedSections, setSavedSections] = useState([]);
  const [allStepsCompleted, setAllStepsCompleted] = useState(false);
  const [uploadProgresss, setUploadProgress] = useState(0);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [uploadFailed, setUploadFailed] = useState(false);
  const [uploadingVideoCreative, setUploadingVideoCreative] = useState(false);
  const [creativeVideoUrl, setCreativeVideoUrl] = useState("");
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const router = useRouter();
  const [loadingStates, setLoadingStates] = useState({
    BasicInformation: false,
    CompanyInformation: false,
    OnboardingCall: false,
    BusinessDetail: false,
    StoreLocations: false,
    Creative: false,
    CampaignGoal: false,
    completeRegistration: false,
  });

  const [formData, setFormData] = useState({
    BasicInformation: {},
    CompanyInformation: {},
    OnboardingCall: {},
    BusinessDetail: {},
    StoreLocations: {},
    Creative: {
      selectedOption: "yes",
    },
    CampaignGoal: {},
  });
  console.log(formData);
  const formDataHandler = (section, values) => {
    setFormData((prev) => ({
      ...prev,
      [section]: values,
    }));
  };

  const completeRegistration = async () => {
    setLoadingStates((prev) => ({ ...prev, completeRegistration: true }));

    try {
      let payload = {
        email: parsedUserData?.email,
        type: "completed",
        is_completely_created: true,
      };

      const successCallbackFunction = () => {
        handleSave("completed");
      };

      const results = await register(
        payload,
        successCallbackFunction,
        "",
        successMessagesEnums.Auth.REGISTER.profileCompletedTitle,
        successMessagesEnums.Auth.REGISTER.profileCompletedText
      );
      console.log("REGISTER RESULTS:", results);

      if (/^4\d{2}$/.test(results?.status)) {
        toast.error(results?.data?.data?.results?.error || null);
      } else if (/^2\d{2}$/.test(results?.status)) {
        // After registration completion navigate to dashboard
        // const campaignId = results?.data?.data?.results?.user?.compaignId;
        // console.log(campaignId, "campaignId");
        // router.push(`/campaign?id=${campaignId}`);
        router.push("/dashboard");
      }
    } catch (error) {
      toast.error("Failed to complete registration");
    } finally {
      setLoadingStates((prev) => ({ ...prev, completeRegistration: false }));
    }
  };

  const accordionSections = {
    information: ["BasicInformation", "CompanyInformation", "OnboardingCall"],
    company: ["BusinessDetail", "StoreLocations"],
    campaign: ["Creative", "CampaignGoal"],
  };

  const toggleSection = (section) => {
    if (canExpandSection(section)) {
      setExpandedSection((prev) => (prev === section ? null : section));
    }
  };

  const isSectionExpanded = (section) => expandedSection === section;

  const handleStart = (section) => {
    setActiveComponent(section);
  };

  useEffect(() => {
    const isComplete = Object.values(accordionSections)
      .flat()
      .every((sec) => completedSections.includes(sec));
    setAllStepsCompleted(isComplete);
  }, [completedSections]);

  const handleSave = (section) => {
    setCompletedSections((prev) => {
      const updatedSections = [...prev, section];
      const isComplete = Object.values(accordionSections)
        .flat()
        .every((sec) => updatedSections.includes(sec));

      setAllStepsCompleted(isComplete);

      return updatedSections;
    });

    setSavedSections((prev) => [...prev, section]);
    setActiveComponent(null);

    const currentAccordion = Object.keys(accordionSections).find((key) =>
      accordionSections[key].includes(section)
    );

    if (currentAccordion) {
      const allSectionsComplete = accordionSections[currentAccordion].every(
        (sec) => [...completedSections, section].includes(sec)
      );

      if (allSectionsComplete) {
        const keys = Object.keys(accordionSections);
        const currentIndex = keys.indexOf(currentAccordion);

        if (currentIndex < keys.length - 1) {
          const nextAccordion = keys[currentIndex + 1];
          setExpandedSection(nextAccordion);
        }
      }
    }
  };

  const handleCancel = () => {
    setActiveComponent(null);
  };
  // const handleCancel = () => {
  //   router.back();
  //   };

  const getStepsLeft = (accordionKey) => {
    const totalSteps = accordionSections[accordionKey].length;

    const completedSteps = accordionSections[accordionKey].filter((section) =>
      completedSections.includes(section)
    ).length;
    return totalSteps - completedSteps;
  };

  const getProgress = (accordionKey) => {
    const totalSteps = accordionSections[accordionKey].length;
    const completedSteps = accordionSections[accordionKey].filter((section) =>
      completedSections.includes(section)
    ).length;
    return (completedSteps / totalSteps) * 100;
  };

  const renderStartButton = (section) => {
    const currentAccordion = Object.keys(accordionSections).find((key) =>
      accordionSections[key].includes(section)
    );

    let isDisabled = false;
    if (currentAccordion) {
      const sectionIndex = accordionSections[currentAccordion].indexOf(section);

      if (sectionIndex > 0) {
        const previousSection =
          accordionSections[currentAccordion][sectionIndex - 1];
        isDisabled = !completedSections.includes(previousSection);
      }
    }

    return (
      <button
        className={`sm:w-[81px] w-[56px] sm:h-[41px] h-[33px] rounded-[7px] text-white ${
          isMounted && isDisabled
            ? "bg-gray-300 cursor-not-allowed"
            : isMounted && completedSections.includes(section)
            ? "bg-bgRed flex !w-[50px] items-center justify-center"
            : "bg-bgBlue"
        }`}
        onClick={() => !isDisabled && handleStart(section)}
        disabled={isMounted && isDisabled}
      >
        {isMounted && completedSections.includes(section) ? (
          <Image
            src="/img/check.png"
            alt="check"
            width={18}
            height={18}
            className="sm:w-[30px] w-[20px]"
          />
        ) : (
          "Start"
        )}
      </button>
    );
  };

  const canExpandSection = (section) => {
    const keys = Object.keys(accordionSections);
    const currentIndex = keys.indexOf(section);

    // Allow only the first accordion or if all previous accordions are complete
    if (currentIndex === 0) return true;

    const previousSections = keys
      .slice(0, currentIndex)
      .flatMap((key) => accordionSections[key]);
    return previousSections.every((sec) => completedSections.includes(sec));
  };

  const identifierMap = {
    BasicInformation: "basic_info",
    CompanyInformation: "company_info",
    OnboardingCall: "onboarding_call",
    BusinessDetail: "business_detail",
    StoreLocations: "store_locations",
    Creative: "creative",
    CampaignGoal: "compaign_goal",
  };

  useEffect(() => {
    setFormData((formData) => ({
      BasicInformation: user.basic_info,
      CompanyInformation: user.company_info,
      BusinessDetail: user.business_detail,
      Creative: {
        selectedOption: user.creative?.length > 0 ? "yes" : "no",
        url: user.creative?.map((item) => item.mediaUploadUrl) || [],
      },
      CampaignGoal: user.compaignGoal,
      StoreLocations: user.store_locations,
    }));
  }, [user]);

  useEffect(() => {
    const keys = Object.keys(accordionSections);
    let nextSectionToExpand = null;

    for (let i = 0; i < keys.length; i++) {
      const currentAccordion = keys[i];
      const allSectionsComplete = accordionSections[currentAccordion].every(
        (sec) => completedSections.includes(sec)
      );

      if (!allSectionsComplete) {
        nextSectionToExpand = currentAccordion;
        break;
      }
    }

    if (!nextSectionToExpand && completedSections.length > 0) {
      nextSectionToExpand = keys[keys.length - 1];
    }

    if (nextSectionToExpand && nextSectionToExpand !== expandedSection) {
      setExpandedSection(nextSectionToExpand);
    }
  }, [completedSections]);

  useEffect(() => {
    if (user?.is_completely_created) {
      router.push("/dashboard");
      return;
    }
  }, [user, router]);

  useEffect(() => {
    if (userData) {
      try {
        const parsedData = JSON.parse(userData);
        setParsedUserData(parsedData);

        if (parsedData.is_completely_created) {
          router.push("/dashboard");
          return;
        }
      } catch (error) {
        console.error("Error parsing user data:", error);
      }
    }

    setIsMounted(true);
  }, [userData, router]);

  const handleSaveData = async (identifier, data, title, text, file = null) => {
    console.log(identifier, data, title, "identifier, data");
    setLoadingStates((prev) => ({ ...prev, [identifier]: true }));

    try {
      let payload = {
        email: parsedUserData?.email,
        type: identifierMap[identifier],
      };

      // For Creative, always use mediaUploadUrl
      if (identifier === "Creative") {
        payload.mediaUploadUrl = formData.Creative?.url || [];
      } else {
        payload[identifierMap[identifier]] = data;
      }

      const successCallbackFunction = () => {
        // handleSave(identifier);
      };

      let contentType = "application/json";

      const results = await register(
        payload,
        successCallbackFunction,
        contentType,
        title,
        text
      );

      if (/^4\d{2}$/.test(results?.status)) {
        toast.error(results?.data?.data?.results?.error || null);
      } else if (/^2\d{2}$/.test(results?.status)) {
        if (identifier === "Creative") {
          setFormData((prev) => ({
            ...prev,
            Creative: {
              selectedOption: data.selectedOption,
              url: prev.Creative?.url || [],
            },
          }));
        } else {
          formDataHandler(identifier, data);
        }
        handleSave(identifier);
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoadingStates((prev) => ({ ...prev, [identifier]: false }));
    }
  };

  useEffect(() => {
    localStorage.setItem("formData", JSON.stringify(formData));
  }, [formData]);

 const uploadVideo = async (files) => {
  setUploadingVideoCreative(true);
  setUploadSuccess(false);
  setUploadFailed(false);
  setUploadProgress(0);

  let visualProgress = 0;
  let targetProgress = 0;

  // Smooth visual progress animation
  const smoothInterval = setInterval(() => {
    setUploadProgress((prev) => {
      if (prev < targetProgress) {
        return prev + 1;
      }
      return prev;
    });
  }, 150);

  const payload = new FormData();
  files.forEach((file) => {
    payload.append("CreativeUploader", file);
  });

  try {
    const response = await uploadVideoCreative(
      token,
      payload,
      (progressEvent) => {
        if (!progressEvent.total) return;

        const percent = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );

        // Backend upload progress → 0–80%
        targetProgress = Math.min(Math.floor(percent * 0.8), 80);
      }
    );

    clearInterval(smoothInterval);

    if (/^4\d{2}$/.test(response?.status)) {
      setUploadFailed(true);
      return;
    }

    if (/^2\d{2}$/.test(response?.status)) {
      // ✅ FULL server objects (not only url string)
      const uploadedFilesFromServer =
        response?.data?.data?.results?.url || [];

      // 🔥 SINGLE SOURCE OF TRUTH — update parent state
      setFormData((prev) => ({
        ...prev,
        Creative: {
          selectedOption: prev.Creative?.selectedOption || "yes",
          url: [...(prev.Creative?.url || []), ...uploadedFilesFromServer],
        },
      }));

      // Final progress animation → 100%
      let simulatedProgress = Math.max(targetProgress, 80);

      const finishInterval = setInterval(() => {
        simulatedProgress += 1;

        if (simulatedProgress >= 100) {
          clearInterval(finishInterval);
          setUploadProgress(100);
          setUploadSuccess(true);
        } else {
          setUploadProgress(simulatedProgress);
        }
      }, 120);
    }
  } catch (error) {
    console.error("Creative upload failed:", error);
    setUploadFailed(true);
  } finally {
    setUploadingVideoCreative(false);
  }
};
  

  const renderActiveComponent = () => {
    switch (activeComponent) {
      case "BasicInformation":
        return (
          <BasicInformation
            onSave={"BasicInformation"}
            onCancel={handleCancel}
            formDataHandler={formDataHandler}
            formData={formData}
            hadleSubmitData={handleSaveData}
            isLoading={loadingStates.BasicInformation}
          />
        );
      case "CompanyInformation":
        return (
          <CompanyInformation
            onSave={"CompanyInformation"}
            onCancel={handleCancel}
            formDataHandler={formDataHandler}
            formData={formData}
            hadleSubmitData={handleSaveData}
            isLoading={loadingStates.CompanyInformation}
          />
        );
      case "OnboardingCall":
        return (
          <OnboardingCall
            onSave={"OnboardingCall"}
            onCancel={handleCancel}
            formDataHandler={formDataHandler}
            formData={formData}
            hadleSubmitData={handleSaveData}
            isLoading={loadingStates.OnboardingCall}
          />
        );
      case "BusinessDetail":
        return (
          <BusinesDetail
            onSave={"BusinessDetail"}
            onCancel={handleCancel}
            formDataHandler={formDataHandler}
            formData={formData}
            hadleSubmitData={handleSaveData}
            isLoading={loadingStates.BusinessDetail}
          />
        );
      case "StoreLocations":
        return (
          <StoreLocations
            onSave={"StoreLocations"}
            onCancel={handleCancel}
            formDataHandler={formDataHandler}
            formData={formData}
            hadleSubmitData={handleSaveData}
            isLoading={loadingStates.StoreLocations}
          />
        );
      case "Creative":
        return (
          <Creative
            onSave={"Creative"}
            onCancel={handleCancel}
            formDataHandler={formDataHandler}
            formData={formData}
            hadleSubmitData={handleSaveData}
            uploadSuccess={uploadSuccess}
            setUploadSuccess={setUploadSuccess}
            uploadFailed={uploadFailed}
            setUploadFailed={setUploadFailed}
            setUploadProgress={setUploadProgress}
            uploadProgresss={uploadProgresss}
            uploadingVideoCreative={uploadingVideoCreative}
            uploadVideo={uploadVideo}
            isLoading={loadingStates.Creative}
            setFormData={setFormData}
          />
        );
      case "CampaignGoal":
        return (
          <CampaignGoal
            onSave={"CampaignGoal"}
            onCancel={handleCancel}
            formDataHandler={formDataHandler}
            formData={formData}
            hadleSubmitData={handleSaveData}
            isLoading={loadingStates.CampaignGoal}
          />
        );
      default:
        return null;
    }
  };

  useEffect(() => {
    if (userData) {
      setParsedUserData(JSON.parse(userData));
    }
  }, [userData]);

  useEffect(() => {
    if (parsedUserData)
      setFormData((formData) => ({
        ...formData,
        BasicInformation: {
          ...formData.BasicInformation,
          firstName: parsedUserData.firstName,
          lastName: parsedUserData.lastName,
        },
      }));
  }, [parsedUserData]);

  if (activeComponent) {
    return <>{renderActiveComponent()}</>;
  }

  const descriptions = {
    BasicInformation: "Tell us about yourself.",
    CompanyInformation: "Tell us about your company",
    OnboardingCall:
      "You are eligible for a free consultation with one of our TV experts",
    BusinessDetail: "Tell us more about your business",
    StoreLocations: "Where is your store located?",
    Creative: "Do you have a creative ready for TV?",
    CampaignGoal: "Your recommended Campaign Goal",
  };

  return (
    <>
      <div className="sm:p-6 p-2 bg-gradient-to-b from-[#F9FAFB] to-[#F0F4FD] min-h-screen">
        <div className="max-w-[980px] w-full mx-auto flex items-center justify-center flex-col mt-6">
          <h1 className="sm:text-[30px] sm:text-start text-center text-[24px] font-semibold text-headingColor">
            Setup Your New Account
          </h1>
          <p className="text-textColor mb-6 sm:text-[16px] text-[12px] sm:text-start text-center">
            Complete these simple steps to get your account ready to run ads
          </p>
          <div className="w-full mx-auto">
            {Object.keys(accordionSections).map((accordionKey) => (
              <div className="commonSection" key={accordionKey}>
                <div
                  className={`arrowSection cursor-pointer ${
                    !canExpandSection(accordionKey) ? "cursor-not-allowed" : ""
                  }`}
                  onClick={() => toggleSection(accordionKey)}
                >
                  <h2 className="sm:text-[24px] text-[16px] font-semibold">
                    {accordionKey === "campaign"
                      ? "Setup Your First Campaign"
                      : accordionKey.charAt(0).toUpperCase() +
                        accordionKey.slice(1)}
                  </h2>

                  <div
                    className="flex items-center justify-between gap-[12px]"
                    suppressHydrationWarning
                  >
                    <p
                      className="sm:text-[14px] text-[10px] text-textColor font-medium"
                      suppressHydrationWarning
                    >
                      {getStepsLeft(accordionKey) === 0
                        ? "Completed"
                        : `${getStepsLeft(accordionKey)} Steps left`}
                    </p>
                    {isMounted && (
                      <Image
                        src={`/img/arrow_${
                          isSectionExpanded(accordionKey) ? "up" : "down"
                        }.png`}
                        alt="toggle"
                        width={18}
                        height={18}
                        className="w-[20px] mt-[2px]"
                      />
                    )}
                  </div>
                </div>
                <div className="mt-[26px]">
                  <div className="w-full h-[1px] bg-gray-200 rounded">
                    {isMounted && isSectionExpanded(accordionKey) && (
                      <div
                        className="h-[2px] bg-green-500 rounded"
                        style={{ width: `${getProgress(accordionKey)}%` }}
                      ></div>
                    )}
                  </div>
                </div>
                {/* <hr className="w-full h-[1px] bg-borderColor mt-[26px]" /> */}
                <div
                  className={`overflow-hidden transition-max-height duration-500 ${
                    isSectionExpanded(accordionKey) ? "max-h-screen" : "max-h-0"
                  }`}
                >
                  <div className="space-y-5 sm:px-6 px-[10px] pb-6">
                    {accordionSections[accordionKey].map((section) => (
                      <div
                        className={`flex items-center justify-between mt-[26px] `}
                        key={section}
                      >
                        <div className="flex items-center space-x-3 sm:w-full w-[250px]">
                          <div
                            className={`sm:size-[56px] size-[34px] bg-[#F1F1F4]  rounded-[10px] flex items-center justify-center ${
                              savedSections.includes(section)
                                ? "opacity-[0.4]"
                                : ""
                            }`}
                          >
                            {section && (
                              <Image
                                src={`/img/${section}.png`}
                                alt={section}
                                width={18}
                                height={18}
                                className="sm:size-[30px] size-[18px]"
                              />
                            )}
                          </div>
                          <div className=" flex items-start justify-start flex-col">
                            <h3 className="font-semibold sm:text-lg text-[14px] text-headingColor">
                              {section.split(/(?=[A-Z])/).join(" ")}
                            </h3>
                            <p className="sm:text-sm text-[11px] text-[#97A0A0] sm:w-full w-[200px]">
                              {descriptions[section] ||
                                "Description not available"}
                            </p>
                          </div>
                        </div>
                        {renderStartButton(section)}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {allStepsCompleted && (
              <div className="flex justify-end mt-6">
                <button
                  className={`bg-green-500 text-white py-2 px-6 rounded-lg text-lg font-semibold flex items-center justify-center gap-2 ${
                    loadingStates.completeRegistration
                      ? "opacity-70 cursor-not-allowed"
                      : ""
                  }`}
                  onClick={completeRegistration}
                  disabled={loadingStates.completeRegistration}
                >
                  {loadingStates.completeRegistration ? (
                    <>
                      <LoaderCircle className="w-5 h-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Complete Your Registration"
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default OnboardingSteps;
