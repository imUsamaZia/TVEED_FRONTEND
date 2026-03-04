import React, { useState, useRef, useEffect } from "react";
import BannerHeading from "../CommonComponents/BannerHeading";
import Info from "../CommonComponents/Info";
import ExpandableFilter from "./CampaignSubComponents/ExpandableFilter";
import CommonDescription from "./CampaignSubComponents/CommonDescription";
import DetailedDemographics from "./CampaignSubComponents/DetailedDemographics";
import { StrategyBiddingCompCards, ageGroups, genders } from "../../data/data";
import Inventory from "./CampaignSubComponents/Inventory";
import SelectedCard from "../CommonComponents/SelectedCard";
import InfoCard from "../CommonComponents/InfoCard";
import DeliveryTimeSlots from "./CampaignSubComponents/DeliveryTimeSlots";
import Creative from "./CampaignSubComponents/Creative";
import CommonButton from "../CompleteRegistrationComponents/CommonButton";
import { useFormik } from "formik";
import * as Yup from "yup";
import Cookies from "js-cookie";
import InMarketInterests from "./CampaignSubComponents/InMarketInterests";
import CreativeGuidelines from "./CampaignSubComponents/CreativeGuidelines";
import StrategyBudget from "./CampaignSubComponents/StrategyBudget";
import CampaignEstimate from "./CampaignSubComponents/CampaignEstimate";
import { handleFormSubmit } from "@/util/GenericFunction";
import {
  createStrategy,
  getStrategyById,
  updateStrategy,
} from "@/api/Strategy/strategy.api";
import { useRouter } from "next/router";
import LocationSelector from "./CampaignSubComponents/LocationSelector";
import { isDayPartingEmpty } from "@/util/dayPartingConverter";
import { useSearchParams } from "next/navigation";
const createValidationSchema = (isUpdate = false) => {
  return Yup.object({
    strategyName: Yup.string().required("Please enter your strategy name"),
    startDate: Yup.string().required("Please select a start date"),
    startTime: Yup.string().required("Please select a start time"),
    endDate: Yup.string().required("Please select an end date"),
    endTime: Yup.string()
      .required("Please select an end time")
      .test(
        "end-time-validation",
        "End time must be greater than start time",
        function (endTime) {
          const { startDate, endDate, startTime } = this.parent;

          if (!startDate || !endDate || !startTime || !endTime) return true;

          if (new Date(endDate) > new Date(startDate)) {
            return true;
          }
          if (new Date(endDate) < new Date(startDate)) {
            return false;
          }
          const start = new Date(`1970-01-01T${startTime}`);
          const end = new Date(`1970-01-01T${endTime}`);

          return end > start;
        }
      ),

    Bidding: Yup.string()
      .required("Please select a bidding option (Automatic or Manual)")
      .oneOf(["Automatic", "Manual"], "Invalid bidding selection"),
    BidFloor: Yup.number().when("Bidding", {
      is: "Manual",
      then: (schema) =>
        schema
          .typeError("Bid Floor is required")
          .required("Bid Floor is required")
          .min(1, "Bid Floor must be greater than 0"),
      otherwise: (schema) => schema.notRequired(),
    }),

    BidCeiling: Yup.number().when("Bidding", {
      is: "Manual",
      then: (schema) =>
        schema
          .typeError("Bid Ceiling is required")
          .required("Bid Ceiling is required")
          .min(1, "Bid Ceiling must be greater than 0"),
      otherwise: (schema) => schema.notRequired(),
    }),

    videoUrl: Yup.array()
      .min(1, "Please upload at least one video file")
      .required("Please upload a video file"),
    AudienceLocation: Yup.object().test(
      "location-required",
      // dynamic messages handled inside the test via createError
      function (value) {
        if (!value) {
          return this.createError({ message: "Please select a location" });
        }

        if (!value.type || value.type.trim() === "") {
          return this.createError({ message: "Please select a location" });
        }

        const type = value.type;

        // NationWide is valid without additional selections
        if (type === "NationWide") return true;

        // Require selections depending on the chosen type
        if (type === "state") {
          if (!Array.isArray(value.states) || value.states.length === 0) {
            return this.createError({ message: "Please select at least one state" });
          }
        }

        if (type === "city") {
          if (!Array.isArray(value.cities) || value.cities.length === 0) {
            return this.createError({ message: "Please select at least one city" });
          }
        }

        if (type === "county") {
          if (!Array.isArray(value.counties) || value.counties.length === 0) {
            return this.createError({ message: "Please select at least one county" });
          }
        }

        if (type === "dma") {
          if (!Array.isArray(value.dmas) || value.dmas.length === 0) {
            return this.createError({ message: "Please select at least one DMA" });
          }
        }

        // If zipcode type is selected, require radius and zip codes
        if (type === "zipcode") {
          if (!value.radius || String(value.radius).trim() === "") {
            return this.createError({ message: "Please select a radius" });
          }

          const zipEmpty =
            !value.zipCode ||
            (Array.isArray(value.zipCode) && value.zipCode.length === 0) ||
            (typeof value.zipCode === "string" && value.zipCode.trim() === "");

          if (zipEmpty) {
            return this.createError({ message: "Please enter ZIP code(s)" });
          }
        }

        return true;
      }
    ),
    day_parting: Yup.object().test(
      "at-least-one-slot",
      "Please select at least one time slot",
      (value) => {
        if (!value) return false;
        if (isUpdate && !isDayPartingEmpty(value)) {
          return true;
        }
        return Object.values(value).some(
          (day) => Array.isArray(day) && day.length > 0
        );
      }
    ),
  });
};

const Strategy = ({
  onSave,
  formDataHandler,
  formData,
  StrategyArray,
  updateSelectedStrategy,
  setStrategyArray,
  setActiveMenu,
}) => {
  const token = Cookies.get("token");
  const router = useRouter();
  const searchParams = useSearchParams();
  const { id, campaignId, strategyId, strategy, update } = router.query;
  const [selected, setSelected] = useState("Weekly");
  const [isLoading, setisLoading] = useState(false);
  const [uploadingVideoCreative, setUploadingVideoCreative] = useState(false);
  const [SeletedVideo, setSeletedVideo] = useState("");
  const dropdownRef = useRef(null);

  const [sections, setSections] = useState({
    sectionOne: true,
    sectionTwo: true,
    sectionThree: true,
    sectionFour: true,
    sectionFive: true,
    sectionSix: true,
    sectionSeven: true,
    sectionEight: true,
    sectionNine: true,
  });

  const toggleSection = (sectionName) => {
    setSections((prevSections) => ({
      ...prevSections,
      [sectionName]: !prevSections[sectionName],
    }));
  };

  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
    setFieldError,
    validateForm,
    setTouched,
  } = useFormik({
    initialValues: {
      id: formData.strategy?.id || "",
      strategyName: formData.strategy?.strategyName || "",
      startDate: formData.strategy?.startDate || "",
      startTime: formData.strategy?.startTime || "",
      endDate: formData.strategy?.endDate || "",
      endTime: formData.strategy?.endTime || "",
      endDateTime: formData.strategy?.endDateTime || "",
      selectedEstimate: formData.strategy?.selectedEstimate || "Weekly",
      Age: formData.strategy?.Age || [],
      Gender: formData.strategy?.Gender || ["All"],
      selectedDays: formData.strategy?.selectedDays || [],
      day_parting: formData.strategy?.day_parting || {
        sunday: [],
        monday: [],
        tuesday: [],
        wednesday: [],
        thursday: [],
        friday: [],
        saturday: [],
      },
      EstimatedHouseHoldIncome:
        formData.strategy?.EstimatedHouseHoldIncome || [],
      EstimatedHouseHoldNetWorth:
        formData.strategy?.EstimatedHouseHoldNetWorth || [],
      Language: formData.strategy?.Language || ["Any"],
      Ethnicity: formData.strategy?.Ethnicity || [],
      Bidding: formData.strategy?.Bidding || "",
      Audiences: formData.strategy?.Audiences || [],
      AudienceLocation: formData.strategy?.AudienceLocation || {
        type: "",
        states: [],
        cities: [],
        counties: [],
        dmas: [],
        zipCode: [],
        radius: "",
      },
      AdFrequencyPerHouseHold:
        formData.strategy?.AdFrequencyPerHouseHold || "10",
      videoUrl: formData.strategy?.videoUrl || [],
      videoFile: formData.strategy?.videoFile || null,
      Inventory: formData.strategy?.Inventory || [],
      LiveSupport: formData.strategy?.LiveSupport || [],
      BidFloor: formData.strategy?.BidFloor || "",
      BidCeiling: formData.strategy?.BidCeiling || "",
    },
    validationSchema: createValidationSchema(!!strategyId || !!update),
    validateOnBlur: true,
    validateOnChange: true,
    enableReinitialize: true,

    onSubmit: async (values) => {
      const normalizedVideoUrl = (values.videoUrl || []).map((item) => {
        if (item?.mediaUploadUrl) {
          return {
            url: item.mediaUploadUrl.url,
            creativeOriginalName: item.mediaUploadUrl.creativeOriginalName,
            externalCreativeName: item.mediaUploadUrl.externalCreativeName,
            externalCreativeUrl: item.mediaUploadUrl.externalCreativeUrl,
          };
        } else if (item?.url) {
          return {
            url: item.url,
            creativeOriginalName: item.creativeOriginalName,
            externalCreativeName: item.externalCreativeName,
            externalCreativeUrl: item.externalCreativeUrl,
          };
        } else {
          return item;
        }
      });
      const filteredDayParting = {};
      Object.keys(values.day_parting).forEach((day) => {
        if (values.day_parting[day] && values.day_parting[day].length > 0) {
          filteredDayParting[day] = values.day_parting[day];
        }
      });

      const finalValues = {
        ...values,
        AdFrequencyPerHouseHold: String(values.AdFrequencyPerHouseHold),
        BidFloor: Number(values.BidFloor),
        BidCeiling: Number(values.BidCeiling),
        demographics: {
          age: values.Age,
          gender: values.Gender,
        },
        selectedDays: values.selectedDays,
        day_parting: filteredDayParting,
        videoUrl: normalizedVideoUrl,
      };

      formDataHandler("strategy", finalValues);
      setisLoading(true);

      const updatedStrategiesArray = StrategyArray.map((strategy) =>
        strategy.id === values.id ? { ...finalValues } : strategy
      );

      const payload = {
        compaignId: campaignId,
        strategies: updatedStrategiesArray,
      };

      const successCallbackFunction = () => {
        if (router.query.strategy === "true") {
          router.push("/dashboard");
          return;
        }
        if (strategy) {
          router.back();
          return;
        }
        if (strategyId) {
          router.push("/dashboard");
          return;
        }
        formDataHandler("campaign", values);
        onSave();
      };

      let results;
      if (strategyId) {
        const payload = { strategyId, ...finalValues };
        results = await updateStrategy(token, payload, successCallbackFunction);
      } else {
        const payload = {
          compaignId: campaignId,
          strategies: [updatedStrategiesArray[0]],
        };
        results = await createStrategy(token, payload, successCallbackFunction);
        console.log(results);
        if (results?.data?.data?.results?.error) {
          setisLoading(false);
        }
        const strategyId = results?.data?.data?.results?.strategies[0]?.id;
        if (strategyId && !update) {
          const params = new URLSearchParams(searchParams.toString());
          params.set("strategyId", strategyId);

          router.replace(`/campaign?${params.toString()}`);
        }
      }

      if (/^4\d{2}$/.test(results?.status)) {
        setisLoading(false);
        setError(results?.data?.data?.results?.error || null);
      } else if (/^2\d{2}$/.test(results?.status)) {
        setisLoading(false);
      }

      console.log(results?.data?.data?.results, "results");
    },
  });

  // Helper: find first error message string from Formik errors (recursively)
  const getFirstErrorMessage = (err) => {
    if (!err) return null;
    if (typeof err === "string") return err;
    if (Array.isArray(err)) {
      for (const item of err) {
        const found = getFirstErrorMessage(item);
        if (found) return found;
      }
      return null;
    }
    if (typeof err === "object") {
      for (const key of Object.keys(err)) {
        const found = getFirstErrorMessage(err[key]);
        if (found) return found;
      }
    }
    return null;
  };

  // Scroll to first visible error helper — optionally target specific error message
  const scrollToFirstError = (message) => {
    // 1) Prefer explicit error nodes (.error_text)
    const errorNodes = Array.from(
      document.querySelectorAll(".error_text, .error")
    );
    if (message) {
      const byText = errorNodes.find(
        (n) =>
          n.textContent &&
          n.textContent.trim().toLowerCase().includes(message.toLowerCase())
      );
      if (byText) {
        byText.scrollIntoView({ behavior: "smooth", block: "center" });
        if (typeof byText.focus === "function") byText.focus();
        return;
      }
    }
    if (errorNodes.length) {
      const el = errorNodes[0];
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      if (typeof el.focus === "function") el.focus();
      return;
    }

    // 2) Try to find any element containing the message text
    if (message) {
      const candidates = Array.from(document.querySelectorAll("p, span, div"));
      const match = candidates.find(
        (n) =>
          n.textContent &&
          n.textContent.trim().toLowerCase().includes(message.toLowerCase())
      );
      if (match) {
        match.scrollIntoView({ behavior: "smooth", block: "center" });
        if (typeof match.focus === "function") match.focus();
        return;
      }
    }

    // 3) Fallback to invalid inputs
    const invalid = document.querySelector(
      '[aria-invalid="true"], input:invalid, select:invalid, textarea:invalid'
    );
    if (invalid && typeof invalid.scrollIntoView === "function") {
      invalid.scrollIntoView({ behavior: "smooth", block: "center" });
      if (typeof invalid.focus === "function") invalid.focus();
    }
  };

  // Custom submit handler
  const handleCustomFormSubmit = async () => {
    const errors = await validateForm();
    handleFormSubmit(validateForm, setTouched, handleSubmit);
    if (errors && Object.keys(errors).length > 0) {
      const firstMessage = getFirstErrorMessage(errors);
      setTimeout(() => scrollToFirstError(firstMessage), 50);
    }
  };
  const [isOpen, setIsOpen] = useState(false);
  const [selectedStrategy, setSelectedStrategy] = useState("");
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const selectStrategy = (strategy) => {
    setStrategyArray((strategies) =>
      strategies.map((strategy) =>
        strategy.id == values.id ? values : strategy
      )
    );
    setSelectedStrategy(strategy.strategyName);
    updateSelectedStrategy(strategy);
    setIsOpen(false);
  };

  const addNewStrategy = () => {
    const newStrategy = {
      id: StrategyArray.length + 1,
      strategyName: `New Strategy ${StrategyArray.length + 1}`,
      // strategyBudget: "",
      selectedEstimate: "Weekly",
      Age: [],
      Gender: ["All"],
      selectedDays: [],
      day_parting: {
        sunday: [],
        monday: [],
        tuesday: [],
        wednesday: [],
        thursday: [],
        friday: [],
        saturday: [],
      },
      EstimatedHouseHoldIncome: [],
      EstimatedHouseHoldNetWorth: [],
      Language: ["Any"],
      Ethnicity: [],
      Bidding: "",
      Audiences: [],
      AudienceLocation: {
        type: "",
        states: [],
        cities: [],
        counties: [],
        dmas: [],
        zipCode: [],
        radius: "",
      },
      AdFrequencyPerHouseHold: "10",
      videoUrl: [],
      videoFile: null,
      Inventory: [],
      LiveSupport: [],
      BidFloor: "",
      BidCeiling: "",
      startDate: "",
      startTime: "",
      endDate: "",
      endTime: "",
    };
    setStrategyArray((prevArray) => [...prevArray, newStrategy]);
    selectStrategy(newStrategy);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const fetchStrategy = async () => {
    const payload = {
      id: strategyId,
    };

    const results = await getStrategyById(token, payload);

    if (/^4\d{2}$/.test(results?.status)) {
    } else if (/^2\d{2}$/.test(results?.status)) {
      const strategyData = results.data.data.results;
      const mappedStrategy = {
        ...strategyData,
        day_parting: strategyData.dayParting || {
          sunday: [],
          monday: [],
          tuesday: [],
          wednesday: [],
          thursday: [],
          friday: [],
          saturday: [],
        },
        AudienceLocation: strategyData.AudienceLocation || {
          type: "",
          states: [],
          cities: [],
          counties: [],
          dmas: [],
          zipCode: [],
          radius: "",
        },
      };

      updateSelectedStrategy(mappedStrategy);
      setStrategyArray((strategyArray) => [...strategyArray, mappedStrategy]);

      // Update formik values with the fetched strategy data
      Object.keys(mappedStrategy).forEach((key) => {
        setFieldValue(key, mappedStrategy[key]);
      });
    }
  };

  useEffect(() => {
    if (strategyId) {
      fetchStrategy();
    }
  }, [strategyId]);

  useEffect(() => {
    if (!StrategyArray.length && campaignId) {
      addNewStrategy();
    }
  }, [campaignId]);

  const onCancel = () => {
    if (strategy) {
      router.back();
      return;
    }

    if (id && strategyId) {
      console.log(id, "id");

      const query = { ...router.query };
      console.log(strategyId, "strategyId");

      delete query.strategyId;
      console.log(strategyId, "strategyId");
      router.replace({
        pathname: router.pathname,
        query,
      });

      window.location.reload();
    } else {
      if (campaignId && !strategyId) {
        setActiveMenu(null);
      }
    }
  };

  useEffect(() => {
    try {
      const userData = Cookies.get("TeevdData");
      if (userData) {
        const parsedData = JSON.parse(userData);

        if (!parsedData) return;

        if (parsedData.creative.mediaUploadUrl) {
          setFieldValue("videoUrl", parsedData.creative.mediaUploadUrl);
        }
      }
    } catch (error) {
      console.error("Error parsing user data from cookie:", error);
    }
  }, []);
  //  const router = useRouter();

  const handleInfoCardClick = () => {
    window.open("/dashboard?faqOnly=true", "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <div className="w-full mx-auto flex items-start justify-center flex-col mt-6 max-w-[1230px] ">
        <div className="flex items-center justify-between w-full flex-col sm:flex-row max-w-[835px]">
          <BannerHeading
            onCancel={onCancel}
            headeing="Set your strategy"
            text="You are creating- My first TV campaign"
          />
        </div>
        <form
          className="w-full  flex items-start justify-center lg:flex-row flex-col gap-[14px] relative"
          onSubmit={(e) => {
            e.preventDefault();
            handleCustomFormSubmit();
          }}
        >
          <div
            className="w-full lg:max-w-[68%] flex items-center bg-white lg:order-1 order-2  rounded-[10px] justify-center  flex-col"
            style={{ boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)" }}
          >
            <div className="w-full mx-auto  flex items-center sm:px-[34px] px-[14px] sm:py-[36px] py-[20px] justify-center flex-col gap-[32px]">
              {/* Strategy name  & Sttrategy daily budget   */}
              <StrategyBudget
                formData={formData}
                handleChange={handleChange}
                handleBlur={handleBlur}
                values={values}
                errors={errors}
                touched={touched}
                setFieldValue={setFieldValue}
              />

              {/* Demographics*/}
              <div
                className="w-full flex gap-[15px] flex-col px-[20px] py-[20px] rounded-[6px]"
                style={{ boxShadow: "0 1px 6px 0 rgb(0 0 0 / 0.05)" }}
              >
                <div className="">
                  <Info title="Demographics" />
                </div>

                {/* Age Filter */}
                <ExpandableFilter
                  title="Age"
                  description="Target audiences by age"
                  options={ageGroups}
                  selectedOptions={values.Age}
                  setSelectedOptions={(options) =>
                    setFieldValue("Age", options)
                  }
                  onCreate={() => setFieldValue("Age", [])}
                />
                {touched.Age && errors.Age && (
                  <p className="error_text">{errors.Age}</p>
                )}

                {/* Gender Filter */}
                <ExpandableFilter
                  title="Gender"
                  description="Target audience by gender"
                  options={genders}
                  selectedOptions={values.Gender}
                  setSelectedOptions={(options) =>
                    setFieldValue("Gender", options)
                  }
                  onCreate={() => setFieldValue("Gender", [])}
                />
                {touched.Gender && errors.Gender && (
                  <p className="error_text">{errors.Gender}</p>
                )}
              </div>

              {/* Detailed demographics*/}
              <div
                className="w-full flex gap-[15px] flex-col px-[20px] py-[20px] rounded-[6px]"
                style={{ boxShadow: "0 1px 6px 0 rgb(0 0 0 / 0.05)" }}
              >
                <DetailedDemographics
                  setFieldValue={setFieldValue}
                  values={values}
                  handleBlur={handleBlur}
                  handleChange={handleChange}
                  errors={errors}
                  touched={touched}
                />
              </div>
              {/* In-market & Interests */}
              <div
                className="w-full mt-[15px] px-[20px] py-[20px] rounded-[6px]"
                style={{ boxShadow: "0 1px 6px 0 rgb(0 0 0 / 0.05)" }}
              >
                <CommonDescription
                  heading="In-market & Interests"
                  text="Target audiences from their points of interests"
                  isOpen={sections.sectionEight}
                  mb="mb-[20px]"
                  toggleSection={() => toggleSection("sectionEight")}
                />
                <div
                  className={`overflow-auto custom-scrollbar transition-[max-height] duration-300 ease-in-out px-[1.5px] ${
                    sections.sectionEight
                      ? "sm:max-h-screen h-auto"
                      : "sm:max-h-0 h-auto"
                  }`}
                >
                  <InMarketInterests
                    Audiences={values.Audiences}
                    setFieldValue={setFieldValue}
                  />
                </div>
              </div>

              <div
                className="w-full  mx-auto mt-[15px] px-[20px] py-[20px] rounded-[6px]"
                style={{ boxShadow: "0 1px 6px 0 rgb(0 0 0 / 0.05)" }}
              >
                <CommonDescription
                  heading="Geographic Targeting"
                  text="Target audiences from their points of interests"
                  isOpen={sections.sectionTwo}
                  toggleSection={() => toggleSection("sectionTwo")}
                />
                <div
                  className={`overflow-hidden  duration-500 ease-in-out ${
                    sections.sectionTwo
                      ? "sm:max-h-screen h-auto"
                      : "sm:max-h-0 h-auto"
                  }`}
                >
                  <LocationSelector
                    AudienceLocation={values.AudienceLocation}
                    setFieldValue={setFieldValue}
                    setTouched={setTouched}
                    errors={errors}
                    touched={touched}
                  />
                  {errors.AudienceLocation && touched.AudienceLocation && (
                    <p className="error_text">{errors.AudienceLocation}</p>
                  )}
                </div>
              </div>
              {/* Inventory */}
              <div
                className="w-full mt-[15px] px-[20px] py-[20px] rounded-[6px]"
                style={{ boxShadow: "0 1px 6px 0 rgb(0 0 0 / 0.05)" }}
              >
                <CommonDescription
                  heading="Inventory"
                  text="Target audiences from their points of interests"
                  isOpen={sections.sectionThree}
                  toggleSection={() => toggleSection("sectionThree")}
                />
                <div
                  className={` mt-[20px] transition-[max-height] duration-300 ease-in-out ${
                    sections.sectionThree
                      ? "sm:max-h-screen h-auto"
                      : "sm:max-h-0 h-auto"
                  }`}
                >
                  <Inventory setFieldValue={setFieldValue} values={values} />
                  {touched.Inventory && errors.Inventory ? (
                    <div>{formik.errors.Inventory}</div>
                  ) : null}
                  {touched.LiveSupport && errors.LiveSupport ? (
                    <div>{errors.LiveSupport}</div>
                  ) : null}
                </div>
              </div>

              {/* Delivery time slots */}
              <div
                className="w-full mx-auto mt-[15px] px-[20px] py-[20px] rounded-[6px]"
                style={{ boxShadow: "0 1px 6px 0 rgb(0 0 0 / 0.05)" }}
              >
                <CommonDescription
                  heading="Delivery time slots"
                  text="Target audiences from their points of interests"
                  isOpen={sections.sectionFour}
                  toggleSection={() => toggleSection("sectionFour")}
                />
                <div
                  className={`overflow-hidden transition-[max-height] duration-300 ease-in-out ${
                    sections.sectionFour
                      ? "sm:max-h-screen h-auto"
                      : "sm:max-h-0 h-auto"
                  }`}
                >
                  <DeliveryTimeSlots
                    formData={formData}
                    handleChange={handleChange}
                    handleBlur={handleBlur}
                    values={values}
                    errors={errors}
                    touched={touched}
                    setFieldValue={setFieldValue}
                  />
                </div>
              </div>
              {/* Bidding */}
              <div
                className="w-full mx-auto mt-[15px] px-[20px] py-[20px] rounded-[6px]"
                style={{ boxShadow: "0 1px 6px 0 rgb(0 0 0 / 0.05)" }}
              >
                <CommonDescription
                  heading="Bidding"
                  text="Target custom audience from partners"
                  isOpen={sections.sectionFive}
                  toggleSection={() => toggleSection("sectionFive")}
                />
                <div
                  className={`overflow-hidden transition-[max-height] duration-300 ease-in-out ${
                    sections.sectionFive
                      ? "sm:max-h-screen h-auto"
                      : "sm:max-h-0 h-auto"
                  }`}
                >
                  <SelectedCard
                    cards={StrategyBiddingCompCards}
                    selectedCard={values.Bidding}
                    errors={errors}
                    touched={touched}
                    onSelectCard={(value) => {
                      setFieldValue("Bidding", value);
                      if (value === "Automatic") {
                        setFieldValue("BidFloor", 10);
                        setFieldValue("BidCeiling", 100);
                      } else if (value === "Manual") {
                        setFieldValue("BidFloor", 5.0);
                        setFieldValue("BidCeiling", 20.0);
                      }
                    }}
                    showBidInputs={true}
                    bidValues={{
                      BidCeiling: values.BidCeiling ?? 0,
                      BidFloor: values.BidFloor ?? 0,
                    }}
                    onBidChange={(field, value) => setFieldValue(field, value)}
                    maxW="sm:max-w-[350px]"
                  />
                </div>
              </div>
              {/* Choose maximum ad frequency per household */}
              <div className="w-full mt-[24px]">
                <h3 className="text-base font-semibold mb-[9px] text-[#3D3D3D]">
                  Choose maximum ad frequency per household
                </h3>
                <input
                  type="number"
                  min={1}
                  defaultValue={10}
                  value={values.AdFrequencyPerHouseHold}
                  onChange={(e) => {
                    const value = e.target.value;
                    setFieldValue("AdFrequencyPerHouseHold", value);
                    console.log(value, "e.target.value");
                  }}
                  onBlur={handleBlur}
                  name="AdFrequencyPerHouseHold"
                  placeholder=""
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {errors.AdFrequencyPerHouseHold &&
                  touched.AdFrequencyPerHouseHold && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.AdFrequencyPerHouseHold}
                    </p>
                  )}
              </div>

              {/* Not sure which frequency to use? */}
              <InfoCard
                message="Not sure which frequency to use?"
                buttonText="Read our post (2 min)"
                onButtonClick={handleInfoCardClick}
              />
              {/* Creative */}
              <div
                className="w-full mx-auto mt-[15px] px-[20px] py-[20px] rounded-[6px]"
                style={{ boxShadow: "0 1px 6px 0 rgb(0 0 0 / 0.05)" }}
              >
                <CommonDescription
                  heading="Creative"
                  text="Target custom audience from partners"
                  isOpen={sections.sectionSix}
                  toggleSection={() => toggleSection("sectionSix")}
                />
                <div
                  className={`overflow-y-auto transition-[max-height] duration-300 ease-in-out ${
                    sections.sectionSix
                      ? "sm:max-h-screen h-auto"
                      : "sm:max-h-0 h-auto"
                  }`}
                >
                  <Creative
                    setSeletedVideo={setSeletedVideo}
                    videoUrl={
                      values.videoUrl
                        ? values.videoUrl
                        : formData.strategy.videoUrl
                    }
                    videoFile={values.videoFile}
                    setFieldValue={setFieldValue}
                    errors={errors}
                    touched={touched}
                    campaignId={campaignId}
                    isStrategyMode={strategy === "true"}
                    strategyId={strategyId}
                    setTouched={setTouched}
                    setFieldError={setFieldError}
                    uploadingVideoCreative={uploadingVideoCreative}
                    setUploadingVideoCreative={setUploadingVideoCreative}
                  />
                </div>
              </div>

              {/* Creative guidelines */}
              <div
                className=" w-full  mx-auto mt-[15px] px-[20px] py-[20px] rounded-[6px]"
                style={{ boxShadow: "0 1px 6px 0 rgb(0 0 0 / 0.05)" }}
              >
                <CommonDescription
                  heading="Creative guidelines"
                  isOpen={sections.sectionSeven}
                  toggleSection={() => toggleSection("sectionSeven")}
                />
                <div
                  className={`overflow-hidden transition-[max-height] duration-500 ease-in-out ${
                    sections.sectionSeven
                      ? "sm:max-h-screen h-auto"
                      : "sm:max-h-0 h-auto"
                  }`}
                >
                  <CreativeGuidelines />
                </div>
              </div>
            </div>
            <CommonButton
              onCancel={onCancel}
              btnText={
                strategy === "true"
                  ? "Create Strategy"
                  : strategyId
                  ? "Save Changes"
                  : "Create Strategy"
              }
              isLoading={isLoading}
              disabled={uploadingVideoCreative}
            />
          </div>
          <div className="w-full  bg-white lg:order-2 order-1 shadow-lg py-[19px] px-[20px] rounded-[11px] lg:max-w-[32%] sticky top-0 right-0">
            <CampaignEstimate
              selected={selected}
              setSelected={setSelected}
              setFieldValue={setFieldValue}
              touched={touched}
              errors={errors}
              values={values}
              handleBlur={handleBlur}
              handleChange={handleChange}
            />
          </div>
        </form>
      </div>
    </>
  );
};

export default Strategy;
