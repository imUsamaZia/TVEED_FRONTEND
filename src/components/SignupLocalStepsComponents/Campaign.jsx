import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import BannerHeading from "../CommonComponents/BannerHeading";
import Info from "../CommonComponents/Info";
import { CampaignBudgetCompCards } from "../../data/data";
import SelectedCard from "../CommonComponents/SelectedCard";
import { useFormik } from "formik";
import * as Yup from "yup";
import CommonButton from "../CompleteRegistrationComponents/CommonButton";
import Advertiser from "./CampaignSubComponents/Advertiser";
import CampaignGoal from "./CampaignSubComponents/CampaignGoal";
import { handleFormSubmit } from "@/util/GenericFunction";
import { useSelector } from "react-redux";
import {
  createCampaign,
  editCampaign,
  getCampaignById,
  campaignList,
} from "@/api/Campaign/campaign";
import Cookies from "js-cookie";
import { useRouter } from "next/router";
import {
  getStrategyByCampaignId,
  deleteStrategy,
} from "@/api/Strategy/strategy.api";
import { Plus, Pencil, MoreVertical, Trash2 } from "lucide-react";
import StripePaymentModal from "../StripePaymentModal/StripePaymentModal";

const validationSchema = Yup.object({
  campaignName: Yup.string().required("Campaign name is required"),
  campaignStartDate: Yup.string().required("Start date is required"),
  campaignEndDate: Yup.string().required("End date is required"),

  youAre: Yup.string().required("Please select one option"),

  budget: Yup.number()
    .typeError("Budget must be a number")
    .required("Budget is required")
    .when("youAre", {
      is: "Daily Budget",
      then: (schema) =>
        schema.min(
          20,
          "For daily budget, enter more than $20 budget"  
        ),
    })
    .when("youAre", {
      is: "Lifetime Budget",
      then: (schema) =>
        schema.min(
          300,
          "For lifetime budget, enter more than $300 budget"
        ),
    }),

  campaignGoal: Yup.string().required("Please select one option"),
});


const Campaign = ({
  onSave,
  onCancel,
  formDataHandler,
  formData,
  id,
  handleMenuClick,
  isLoading,
  setIsLoading,

}) => {
  const token = Cookies.get("token");
  const router = useRouter();
  const dropdownRef = useRef(null);
  const [userId, setUserId] = useState(null);
  const [campaignCount, setCampaignCount] = useState(0);
  const [showStripeModal, setShowStripeModal] = useState(false);
  const [isPaymentRequired, setIsPaymentRequired] = useState(false);
  const [pendingCampaignData, setPendingCampaignData] = useState(null);

  const [CampaignEstimate, setCampaignEstimate] = useState(
    formData.campaign?.selectedEstimate || "Daily"
  );
  const [isFocused, setIsFocused] = useState(false);
  const [selectedAdvertiser, setSelectedAdvertiser] = useState(null);
  const [campaignData, setCampaignData] = useState({});
  const [campaignStrategies, setCampaignStrategies] = useState([]);
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [strategyCreated, setStrategyCreated] = useState(false);
  const [selectedCard, setSelectedCard] = useState(
    formData.campaign?.youAre || ""
  );
  const { isCreateCampaignLoading, isCreateCampaignError, CreateCampaignData } =
    useSelector((state) => state.campaignApi);

  const getAndSetCampaign = async () => {
    const payload = {
      id: id,
    };

    const results = await getCampaignById(token, payload);

    if (/^2\d{2}$/.test(results?.status)) {
      setCampaignData(results.data.data.results.compaign);
      setSelectedCard(results.data.data.results.compaign.compaignBudget);
      setStrategyCreated(results.data.data.results.isStrategyCreated);

    }
  };

  const getUserCampaignCount = async () => {
    try {
      const payload = {};
      const results = await campaignList(token, payload);

      if (/^2\d{2}$/.test(results?.status)) {
        const campaigns = results.data.data.results.campaigns || [];
        setCampaignCount(campaigns.length);
      }
    } catch (error) {
      console.error("Error fetching campaign count:", error);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdownId(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (token) {
      getUserCampaignCount();
    }
  }, [token]);
  const getStrategiesForCampaign = async () => {
    const payload = {
      compaignId: id,
    };
    const response = await getStrategyByCampaignId(token, payload);

    if (/^2\d{2}$/.test(response?.status)) {
      setCampaignStrategies(response.data.data.results.strategy);
    }
  };

  useEffect(() => {
    if (id) {
      getAndSetCampaign();
      getStrategiesForCampaign();
    }
  }, [id]);

  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
    validateForm,
    setTouched,
  } = useFormik({
    initialValues: {
      campaignName:
        formData.campaign?.campaignName || campaignData.compaignName || "",
      campaignStartDate:
        formData.campaign?.campaignStartDate ||
        campaignData.compaignStartDate ||
        "",
      campaignEndDate:
        formData.campaign?.campaignEndDate ||
        campaignData.compaignEndDate ||
        "",
      youAre: formData.campaign?.youAre || campaignData.compaignBudget || "",
      budget: formData.campaign?.budget || campaignData.budget || "",
      selectedEstimate:
        formData.campaign?.selectedEstimate ||
        campaignData.selectedEstimate ||
        "",
      campaignGoal:
        formData.campaign?.campaignGoal || campaignData.compaignGoal || "",
    },
    validationSchema: validationSchema,
    validateOnBlur: true,
    validateOnChange: true,
    enableReinitialize: true,
    onSubmit: async (values) => {
      setIsLoading(true);

      try {
        const payload = {
          compaignName: values.campaignName,
          compaignStartDate: values.campaignStartDate,
          compaignEndDate: values.campaignEndDate,
          advertiserId: selectedAdvertiser?.id,
          compaignEstimate: values.selectedEstimate || "Daily",
          compaignBudget: values.youAre,
          budget: values.budget,
          compaignGoal: values.campaignGoal,
          is_payment: isPaymentRequired,
        };

        // If this is a new campaign (not editing) and it's not the first campaign, 
        // show stripe modal instead of creating immediately
        if (!id && campaignCount > 0 && !isPaymentRequired) {
          setIsPaymentRequired(true);
          setPendingCampaignData(payload);
          setShowStripeModal(true);
          setIsLoading(false);
          return;
        }

        const successCallbackFunction = () => {
          formDataHandler("campaign", values);
          onSave();
        };

        if (id) {
          const editSuccessCallback = () => {
            console.log(strategyCreated, "strategyCreated");

            if (strategyCreated) {
              router.push("/campaign-list");
              console.log("campaign-list");
            } else {
              console.log("No strategy created yet");
              createStrategyForCampaign();
            }
          };
          await editCampaign(
            token,
            { ...payload, compaignId: id },
            editSuccessCallback,
            true

          );
        } else {
          const results = await createCampaign(
            token,
            payload,
            successCallbackFunction
          );

          const query = {
            ...router.query,
            campaignId: results.data.data.results.compaign.id,
          };

          router.push({
            pathname: router.pathname,
            query: query,
          });
        }
      } catch (error) {
        console.error("Error submitting campaign:", error);
        // You might want to show an error toast here
      } finally {
        setIsLoading(false);
      }
    },
  });
  const handleCardSelect = (title) => {
    const selected = CampaignBudgetCompCards.find(
      (card) => card.title === title
    );
    if (selected) {
      setSelectedCard(title);
      setFieldValue("youAre", selected.title);

    }
  };

  // Custom submit handler
  const handleCustomFormSubmit = () => {
    handleFormSubmit(validateForm, setTouched, handleSubmit);
  };

  const editStrategy = (id) => {
    handleMenuClick("strategy");
    setOpenDropdownId(null);
    router.push(
      {
        pathname: router.pathname,
        query: { ...router.query, strategyId: id },
      },
      undefined,
      { shallow: true }
    );
  };

  const handleDeleteStrategy = async (strategyId) => {
    try {
      const payload = {
        id: strategyId.toString(),
      };

      const response = await deleteStrategy(token, payload);

      if (/^2\d{2}$/.test(response?.status)) {
        await getStrategiesForCampaign();
      }
    } catch (error) {
      console.error("Error deleting strategy:", error);
    } finally {
      setOpenDropdownId(null);
    }
  };

  const toggleDropdown = (id) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  const createStrategyForCampaign = () => {
    const query = {
      campaignId: id,
      strategy: true,
      update: true,
      ...(strategyCreated === false && { fromCampaignCreate: true }),
    };

    router.push({
      pathname: router.pathname,
      query: query,
    });
    handleMenuClick("strategy");
  };

  const handlePaymentSuccess = async () => {
    // After successful payment, create the campaign with is_payment flag set to true
    if (pendingCampaignData) {
      setShowStripeModal(false);
      setIsLoading(true);

      try {
        const successCallbackFunction = () => {
          formDataHandler("campaign", values);
          onSave();
          setIsPaymentRequired(false);
          setPendingCampaignData(null);
        };

        const results = await createCampaign(
          token,
          { ...pendingCampaignData, is_payment: true },
          successCallbackFunction
        );

        const query = {
          ...router.query,
          campaignId: results.data.data.results.compaign.id,
        };

        router.push({
          pathname: router.pathname,
          query: query,
        });
      } catch (error) {
        console.error("Error creating campaign after payment:", error);
      } finally {
        setIsLoading(false);
      }
    }
  };


  console.log(id, strategyCreated)

  return (
    <>
      <StripePaymentModal
        isOpen={showStripeModal}
        onClose={() => {
          setShowStripeModal(false);
          setIsPaymentRequired(false);
        }}
        user_id={userId}
        onSuccess={handlePaymentSuccess}
      />
      <div className="w-full flex items-center justify-center flex-col mt-6 max-w-[1230px] mx-auto">
        <BannerHeading
          onCancel={onCancel}
          headeing="Set your campaign"
          text="You are creating- My first TV campaign "
        />
        <form
          className="w-full  flex items-start lg:flex-row flex-col gap-[14px] relative"
          onSubmit={(e) => {
            e.preventDefault();
            handleCustomFormSubmit();
          }}
        >
          <div
            className="w-full flex items-start lg:order-1 order-2 bg-white  rounded-[10px] justify-center flex-col"
            style={{ boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)" }}
          >
            <div className="w-full mx-auto  flex items-center sm:px-[34px] px-[14px] sm:py-[36px] py-[20px] justify-center flex-col gap-[32px]">
              {/*Campaign name */}
              <div className="basic_information_Input_feilds  ">
                <div className="w-full items-start justify-start flex flex-col gap-[6px]">
                  <label htmlFor="firtsName" className="">
                    <Info title="Campaign name" />
                  </label>
                  <input
                    type="text"
                    id="campaignName"
                    name="campaignName"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.campaignName}
                    placeholder="My first TV campaign"
                    className={`w-full py-[10px] px-[13px]  text-sm font-medium outline-none border rounded-[9px] focus:border-[2px] focus:ring-bgBlue focus:border-bgBlue ${errors.campaignName && touched.campaignName
                      ? "border-red-600"
                      : "border-borderColor"
                      }`}
                    style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                  />
                  {errors.campaignName && touched.campaignName && (
                    <p className="error_text">{errors.campaignName}</p>
                  )}
                </div>
              </div>

              <div className="w-full flex sm:flex-row flex-col gap-[15px]">
                {/* Campaign start date */}
                <div className="basic_information_Input_feilds">
                  <div className="w-full items-start justify-start flex flex-col gap-[6px]">
                    <label htmlFor="Start date" className="">
                      <Info title="Campaign start date" />
                    </label>
                    <input
                      type="date"
                      id="Startdate"
                      onChange={(e) => {
                        handleChange(e);
                        // Calculate one month later and set end date
                        if (e.target.value) {
                          const startDate = new Date(e.target.value);
                          const endDate = new Date(startDate);
                          endDate.setMonth(startDate.getMonth() + 1);

                          // Format as YYYY-MM-DD
                          const formattedEndDate = endDate
                            .toISOString()
                            .split("T")[0];
                          setFieldValue("campaignEndDate", formattedEndDate);
                        }
                      }}
                      name="campaignStartDate"
                      onBlur={handleBlur}
                      value={values.campaignStartDate}
                      min={new Date().toISOString().split("T")[0]}
                      placeholder="Enter date"
                      className={`w-full py-[10px] px-[13px] text-sm font-medium outline-none border rounded-[9px] focus:border-[2px] focus:ring-bgBlue focus:border-bgBlue ${errors.campaignStartDate && touched.campaignStartDate
                        ? "border-red-600"
                        : "border-borderColor"
                        }`}
                      style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                    />
                    {errors.campaignStartDate && touched.campaignStartDate && (
                      <p className="error_text">{errors.campaignStartDate}</p>
                    )}
                  </div>
                </div>

                {/* Campaign end date */}
                <div className="basic_information_Input_feilds">
                  <div className="w-full items-start justify-start flex flex-col gap-[6px]">
                    <label htmlFor="enddate" className="">
                      <Info title="Campaign end date" />
                    </label>
                    <input
                      type="date"
                      id="enddate"
                      onChange={handleChange}
                      name="campaignEndDate"
                      onBlur={handleBlur}
                      value={values.campaignEndDate}
                      min={
                        values.campaignStartDate ||
                        new Date().toISOString().split("T")[0]
                      }
                      placeholder="Enter date"
                      className={`w-full py-[10px] px-[13px] text-sm font-medium outline-none border rounded-[9px] focus:border-[2px] focus:ring-bgBlue focus:border-bgBlue ${errors.campaignEndDate && touched.campaignEndDate
                        ? "border-red-600"
                        : "border-borderColor"
                        }`}
                      style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                    />
                    {errors.campaignEndDate && touched.campaignEndDate && (
                      <p className="error_text">{errors.campaignEndDate}</p>
                    )}
                  </div>
                </div>
              </div>
              {/* Advertiser */}
              <Advertiser
                industryWebsite={values.industryWebsite}
                industryName={values.industryName}
                industry={values.industry}
                values={values}
                setFieldValue={setFieldValue}
                errors={errors}
                touched={touched}
                hidden="hidden"
                setSelectedAdvertiser={setSelectedAdvertiser}
                selectedAdvertiser={selectedAdvertiser}
              />
              {/* Campaign budget cards */}
              <div className="basic_information_Input_feilds ">
                <div className="w-full items-start justify-start flex flex-col gap-[6px]">
                  <label htmlFor="youAre">
                    <Info title="Campaign budget" />
                  </label>
                  <SelectedCard
                    cards={CampaignBudgetCompCards}
                    selectedCard={selectedCard}
                    onSelectCard={handleCardSelect}
                    budget={values.youAre}
                    maxW="sm:max-w-[377px]"
                  />
                  {errors.youAre && touched.youAre && (
                    <p className="error_text">{errors.youAre}</p>
                  )}
                </div>
              </div>
              {/* enter  Budget */}
              <div className="w-full flex items-start justify-start flex-col gap-[4px]">
                <label htmlFor="">
                  <Info title="Budget" />
                </label>

                <div className="relative w-full">
                  {/* Dollar Sign (Only Shows on Focus) */}
                  {isFocused && (
                    <span className="absolute left-3 top-1/2 mt-[1px] transform -translate-y-1/2 text-[#1d1a1a] font-medium">
                      ${" "}
                    </span>
                  )}

                  {/* Input Field */}
                  <input
                    type="number"
                    min={1}
                    placeholder="Enter your budget"
                    name="budget"
                    value={values.budget}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => {
                      if (isFocused && !values.budget) {
                        setIsFocused(false);
                      }
                      // Also ensure it's not below 1
                      // if (parseInt(values.budget) < 1) {
                      //   setFieldValue("budget", 1);
                      // }
                    }}
                    onChange={(e) => {
                      const value = parseInt(e.target.value);
                      if (value >= 1 || e.target.value === "") {
                        setFieldValue("budget", e.target.value);
                      }
                    }}
                    className={`w-full py-[10px] px-[13px] ${isFocused ? "pl-[21px]" : "pl-3"
                      } sm:mt-[4px] mt-0 text-sm font-medium outline-none border border-borderColor  rounded-[9px] focus:border-[2px] focus:ring-bgFocusBlue focus:border-bgFocusBlue ${errors.budget && touched.budget
                        ? "border-red-600"
                        : "border-borderColor"
                      }`}
                    style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                  />
                </div>


                {errors.budget && touched.budget && (
                  <p className="error_text">{errors.budget}</p>
                )}
              </div>
              <CampaignGoal
                campaignGoal={campaignData.campaignGoal || values.campaignGoal}
                values={values}
                setFieldValue={setFieldValue}
                errors={errors}
                touched={touched}
                formData={formData}
                isStrategyCreated={strategyCreated}
              />
              {/* Campaign goal */}
            </div>
            <CommonButton
              onCancel={onCancel}
              btnText={id && strategyCreated ? "Update" : (id ? "Update" : "Create Campaign")}
              isLoading={isLoading}
              disabled={isLoading}
            />
          </div>

          <div className="w-full bg-white lg:order-2 order-1 shadow-lg p-[20px] rounded-[11px] lg:max-w-[377px] sticky top-0 right-0">
            {/* Campaign Estimate */}
            <div
              className="w-full flex-col rounded-lg p-[12px] items-start justify-start flex gap-3 "
              style={{ boxShadow: "0 5px 25px -3px rgb(0 0 0 / 0.1)" }}
            >
              <div className="">
                <Info title="Campaign Estimate" />
                <p className="text-sm text-[#667085] mt-[3px]">
                  Based on your daily budget of $500, your campaign <br />{" "}
                  estimated results are
                </p>
              </div>
              <div className=" w-full justify-start flex-col gap-5 flex items-start ">
                <div className=" justify-start flex-col gap-[6px] flex items-start">
                  <div className="flex items-center space-x-4">
                    <button
                      type="button"
                      className={`flex items-center text-sm font-medium  transition-colors ${CampaignEstimate === "Weekly"
                        ? " text-headingColor "
                        : "text-headingColor "
                        }`}
                      onClick={() => {
                        setCampaignEstimate("Weekly");
                        setFieldValue("selectedEstimate", "Weekly");
                      }}
                    >
                      <div
                        className={`sm:size-[22px] size-[16px]  mr-2 flex items-center justify-center rounded-full border transition-all ${CampaignEstimate === "Weekly"
                          ? "bg-[#235DBF] border-[#235DBF]"
                          : "bg-white border-[#235DBF]"
                          }`}
                      >
                        {CampaignEstimate === "Weekly" && (
                          <Image
                            src="/img/check.png"
                            alt="Check"
                            width={12}
                            height={12}
                          />
                        )}
                      </div>
                      Weekly
                    </button>
                    <button
                      type="button"
                      className={`flex items-center text-sm font-medium transition-colors ${CampaignEstimate === "Daily"
                        ? "text-headingColor"
                        : "text-headingColor"
                        }`}
                      onClick={() => {
                        setCampaignEstimate("Daily");
                        setFieldValue("selectedEstimate", "Daily"); // Update Formik value
                      }}
                    >
                      <div
                        className={` sm:size-[22px] size-[16px] mr-2  flex items-center justify-center rounded-full border transition-all ${CampaignEstimate === "Daily"
                          ? "bg-[#235DBF] border-[#235DBF]"
                          : "bg-white border-[#235DBF]"
                          }`}
                      >
                        {CampaignEstimate === "Daily" && (
                          <Image
                            src="/img/check.png"
                            alt="Check"
                            width={12}
                            height={12}
                          />
                        )}
                      </div>
                      Daily
                    </button>
                  </div>
                  {touched.selectedEstimate && errors.selectedEstimate && (
                    <p className="error_text">{errors.selectedEstimate}</p>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center p-[11px] justify-center gap-[9px] bg-[#235DBF] text-white rounded-lg">
                    <div className="size-[32px] rounded-full bg-[#F6F7FE] flex justify-center items-center">
                      <Image
                        src="/img/Impressions.png"
                        alt="Check"
                        width={12}
                        height={12}
                        className="w-[19px]"
                      />
                    </div>
                    <div className="flex flex-col items-start justify-start text-white">
                      <p className="text-sm font-normal">Impressions</p>
                      <p className="text-lg font-medium">117K-244K</p>
                    </div>
                  </div>
                  <div className="flex items-center p-[11px] justify-center gap-[9px] bg-[#235DBF] text-white rounded-lg">
                    <div className="size-[32px] rounded-full bg-[#F6F7FE] flex justify-center items-center">
                      <Image
                        src="/img/Households.png"
                        alt="Check"
                        width={12}
                        height={12}
                        className="w-[19px]"
                      />
                    </div>
                    <div className="flex flex-col items-start justify-start text-white">
                      <p className="text-sm font-normal">Households</p>
                      <p className="text-lg font-medium">117K-244K</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {id && (
              <div
                className="w-full flex items-center rounded-lg  p-[12px] justify-start gap-4 mt-[23px] flex-col"
                style={{ boxShadow: "0 5px 25px -3px rgb(0 0 0 / 0.1)" }}
              >
                <div className="">
                  <Info title="Campaign Strategies" />
                  <p className="text-sm text-[#667085] mt-[3px]">
                    List of strategies associated with this campaign <br />
                  </p>
                </div>

                <div className=" rounded w-full">
                  {campaignStrategies.length ? (
                    <>
                      {campaignStrategies.map(({ id, strategyName }) => (
                        <div
                          key={id}
                          className="flex hover:bg-[#f2f4f6] justify-between w-full items-center p-2 rounded-lg"
                        >
                          <div className="w-full flex items-center justify-between">
                            <p className="text-sm font-medium text-[#10213C] truncate">
                              {strategyName}
                            </p>

                            <div className="relative">
                              <button
                                onClick={() => toggleDropdown(id)}
                                className="p-1 rounded-full hover:bg-gray-100"
                                type="button"
                              >
                                <MoreVertical
                                  size={18}
                                  className="text-gray-500"
                                />
                              </button>

                              {openDropdownId === id && (
                                <div
                                  ref={dropdownRef}
                                  className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200"
                                >
                                  <div className="py-1">
                                    <button
                                      onClick={() => editStrategy(id)}
                                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                                      type="button"
                                    >
                                      <Pencil size={14} className="mr-2" />
                                      Edit
                                    </button>
                                    <button
                                      onClick={() => handleDeleteStrategy(id)}
                                      className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100 w-full text-left"
                                      type="button"
                                    >
                                      <Trash2 size={14} className="mr-2" />
                                      Delete
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                      {campaignStrategies.length === 0 && (
                        <div className="w-full flex items-center justify-between text-[#235CBF]">
                          <button
                            onClick={createStrategyForCampaign}
                            className="p-1 rounded hover:bg-gray-100 w-full text-[14px] font-semibold flex justify-center items-center gap-2"
                            type="button"
                          >
                            Create Strategy
                            <span>
                              <Plus size={18} />
                            </span>
                          </button>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <div className="w-full flex items-center justify-between">
                        <p className="w-full text-[12px] text-center mb-1">
                          No strategy found
                        </p>
                      </div>
                      <div className="w-full flex items-center justify-between text-[#235CBF]">
                        <button
                          onClick={createStrategyForCampaign}
                          className="p-1 rounded hover:bg-gray-100 w-full  text-[14px] font-semibold flex justify-center items-center gap-2"
                          type="button"
                        >
                          Create Strategy
                          <span>
                            <Plus size={18} />
                          </span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </form>
      </div>
    </>
  );
};

export default Campaign;
