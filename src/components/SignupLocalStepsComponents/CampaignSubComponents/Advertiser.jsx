import { useState, useEffect } from "react";
import Image from "next/image";
import Info from "@/components/CommonComponents/Info";
import StrategyDropdown from "@/components/CommonComponents/StrategyDropdown";
// import { editIndustry } from "../../../data/data";
// import { industries } from "@/utils/date";
import { fetchIndustries } from "@/utils/fetchIndustries";

import { motion, AnimatePresence } from "framer-motion";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  CallUpdateAdvertiserApi,
  CallGetAllAdvertisersApi,
  CallCreateAdvertiserApi,
  CallDeleteAdvertiserApi,
} from "@/store/advertiserApi-Slice";
import Cookies from "js-cookie";
import { Plus, Pencil } from "lucide-react";
import { toast } from "react-toastify";

// Validation schemas remain unchanged
const createValidationSchema = Yup.object({
  companyName: Yup.string().required("Company name is required"),
  companyWebsite: Yup.string()
    .url("Invalid URL")
    .required("Company website is required"),
  industry: Yup.string().required("Industry is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
});

const editValidationSchema = Yup.object({
  industryName: Yup.string().required("Company name is required"),
  industry: Yup.string().required("Industry is required"),
  industryWebsite: Yup.string()
    .url("Invalid URL")
    .required("Company website is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
});

const Advertiser = ({
  block = "block",
  block_heading = "block",
  border = "border",
  rounded = "rounded-lg",
  shadow = "shadow-sm",
  flex = "flex",
  hidden = "flex",
  dropdow_h = "max-h-[253px]",
  setSelectedAdvertiser,
  // allow parent to trigger opening the create modal
  openCreate = false,
  onCreateClose,
  // hide edit buttons when rendering in some pages
  hideEditButton = false,
  button_hide = "flex",
  // when true, always show the advertisers as a vertical list (not a dropdown)
  listView = false,
  // optional: parent-passed advertisers slice and paging info
  advertisers: propAdvertisers,
  currentPage = 1,
  itemsPerPage = 10,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [editAdvertiser, setEditAdvertiser] = useState(null);
  const [copied, setCopied] = useState(false);
  const [currentAdvertiser, setCurrentAdvertiser] = useState(null);
  const [createAdvertiser, setCreateAdvertiser] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const dispatch = useDispatch();
  const [industries, setIndustries] = useState([]);

  // If parent requests opening the create modal, respond to it
  useEffect(() => {
    if (openCreate) {
      setCreateAdvertiser(true);
    }
  }, [openCreate]);

  const {
    isUpdateAdvertiserLoading,
    getAllAdvertisersData,
    isCreateAdvertiserLoading,
    isDeleteAdvertiserLoading,
  } = useSelector((state) => state.advertiserApi);

  // if parent passed a sliced advertisers array, prefer it; otherwise normalize from store
  const advertisersFromStore = Array.isArray(getAllAdvertisersData)
    ? getAllAdvertisersData
    : (getAllAdvertisersData?.advertiser ?? []);
  const advertisersList = Array.isArray(propAdvertisers) ? propAdvertisers : advertisersFromStore;

  // Formik setups remain unchanged
  const createAdvertiserFormik = useFormik({
    initialValues: {
      companyName: "",
      companyWebsite: "",
      industry: "",
      email: "",
    },
    validationSchema: createValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        await dispatch(CallCreateAdvertiserApi(values)).unwrap();
        toast.success("Advertiser created successfully!");
        setCreateAdvertiser(false);
        if (onCreateClose) onCreateClose();
        resetForm();
      } catch (error) {
        console.error("Create advertiser failed:", error);
      }
    },
  });

  const editAdvertiserFormik = useFormik({
    initialValues: {
      industryName: editAdvertiser?.companyName || "",
      industry: editAdvertiser?.industry || "",
      industryWebsite: editAdvertiser?.companyWebsite || "",
      email: editAdvertiser?.email || "",
      
    },
    
    validationSchema: editValidationSchema,
    onSubmit: async (values) => {
      try {
        const payload = {
          advertiserId: editAdvertiser?.id,
          companyName: values.industryName,
          companyWebsite: values.industryWebsite,
          industry: values.industry,
          email: values.email,
        };
        await dispatch(CallUpdateAdvertiserApi(payload)).unwrap();
        setEditAdvertiser(null);
        dispatch(CallGetAllAdvertisersApi({ offSet: (currentPage - 1) * itemsPerPage, limit: itemsPerPage }));
      } catch (error) {
        console.error("Update advertiser failed:", error);
        toast.error(error || "Failed to update advertiser.");
      }
    },
    
    enableReinitialize: true,
  });
  useEffect(() => {
    if (block === "block") {
      dispatch(CallGetAllAdvertisersApi({ offSet: (currentPage - 1) * itemsPerPage, limit: itemsPerPage }));
    }
  }, [block]);

  useEffect(() => {
    if (advertisersList?.length > 0 && !currentAdvertiser) {
      setCurrentAdvertiser(advertisersList[0]);
      setSelectedAdvertiser(advertisersList[0]);
    }
  }, [advertisersList, currentAdvertiser, setSelectedAdvertiser]);

  const handleAdvertiserDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  const onSelectCard = (advertiser) => {
    setCurrentAdvertiser(advertiser);
    setSelectedAdvertiser(advertiser);
    setIsOpen(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(editAdvertiser?.id || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // New function to handle delete confirmation
  const handleDeleteAdvertiser = async () => {
    try {
      await dispatch(
        CallDeleteAdvertiserApi({ id: editAdvertiser?.id })
      ).unwrap();
      setEditAdvertiser(null);
      setShowDeleteConfirm(false);
      // Update local state
      if (currentAdvertiser?.id === editAdvertiser?.id) {
        const remainingAdvertisers = advertisersFromStore.filter(
          (adv) => adv.id !== editAdvertiser.id
        );
        setCurrentAdvertiser(remainingAdvertisers[0] || null);
        setSelectedAdvertiser(remainingAdvertisers[0] || null);
      }
      toast.success("Advertiser deleted successfully!");
    } catch (error) {
      console.error("Delete advertiser failed:", error);
      toast.error(error || "Failed to delete advertiser.");
    }
  };
  useEffect(() => {
    if (block === "block") {
      const loadIndustries = async () => {
        const data = await fetchIndustries();
        const unique = Array.from(
          new Map(data.map((item) => [item.description, item])).values()
        );

        setIndustries(unique);
      };
      loadIndustries();
    }
  }, [block]);

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    createAdvertiserFormik.handleSubmit(e);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    editAdvertiserFormik.handleSubmit(e);
  };

  const handleCreateButtonClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    createAdvertiserFormik.handleSubmit();
  };

  const handleEditButtonClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    editAdvertiserFormik.handleSubmit();
  };

  return (
    <div className="w-full flex-col items-center justify-start">
      <div className={`${block_heading}`}>
        <Info title="Advertiser" />
      </div>
      <div className="flex items-center justify-center flex-col gap-3">
        {!listView && (
          <div
            className={`${border} w-full ${shadow} sm:justify-between sm:gap-0 ${!listView ? "cursor-pointer" : ""} gap-5 justify-center flex-row  border-borderColor ${rounded} px-4 py-[13px] flex items-center mt-2`}
            onClick={handleAdvertiserDropdown}
          >
            <div className="flex sm:items-end items-center w-full sm:w-auto gap-4">
              <Image
                src={currentAdvertiser?.logo || "/img/Golfers_Hideway.png"}
                alt="Advertiser Logo"
                width={35}
                height={32}
                className="w-[35px] h-[32px]"
              />
              <div className="flex-1 flex items-start flex-col">
                <div className="flex items-start w-full gap-3">
                  <h3 className="text-base font-medium text-textColor">
                    {currentAdvertiser?.companyName
                      ? currentAdvertiser.companyName.split(" ").length > 6
                        ? currentAdvertiser.companyName
                            .split(" ")
                            .slice(0, 6)
                            .join(" ") + "..."
                        : currentAdvertiser.companyName
                      : "No Advertiser"}
                  </h3>
                  <p className="text-sm text-gray-500 ml-6">
                    {currentAdvertiser?.email || ""}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <span className="text-[12px] font-normal text-[#667085]">
                    {currentAdvertiser?.industry}
                  </span>
                  <p className="text-[14px] sm:block hidden font-normal text-[#667085]">
                    {currentAdvertiser?.companyWebsite}
                  </p>
                </div>
                <p className="text-[14px] sm:hidden block font-normal text-[#667085]">
                  {currentAdvertiser?.companyWebsite}
                </p>
              </div>
            </div>

            {!listView && (
              <Image
                src={isOpen ? "/img/arrow_up.png" : "/img/arrow_down.png"}
                alt="Toggle"
                width={16}
                height={16}
                className={`size-[14px] ${block}`}
              />
            )}
          </div>
        )}
        {(isOpen || listView) && (
          <div className="flex items-center w-full justify-center flex-col gap-3 ">
              <div className={`${dropdow_h} overflow-auto w-full space-y-2 custom-scrollbar`}>
              {advertisersList.map((advertiser) => (
                <div
                  key={advertiser.id}
                  className={`${border} w-full ${shadow}  sm:justify-between sm:gap- cursor-pointer gap-5 justify-start sm:flex-row flex-col border-borderColor ${rounded} px-4 py-[13px] flex sm:items-center items-start `}
                  onClick={() => onSelectCard(advertiser)}
                >
                  <div className="flex sm:items-end items-center w-full sm:w-auto gap-4">
                    <Image
                      src={advertiser.logo || "/img/Golfers_Hideway.png"}
                      alt="Advertiser Logo"
                      width={35}
                      height={32}
                      className="w-[35px] h-[32px]"
                    />
                    <div className="flex-1 flex items-start flex-col">
                      <div className="flex items-start w-full gap-3">
                        <h3 className="text-base font-medium text-textColor">
                          {advertiser?.companyName
                            ? advertiser.companyName.split(" ").length > 4
                              ? advertiser.companyName
                                  .split(" ")
                                  .slice(0, 4)
                                  .join(" ") + "..."
                              : advertiser.companyName
                            : "No Advertiser"}
                        </h3>
                        <p className="text-sm text-gray-500 ml-6">
                          {advertiser?.email || ""}
                        </p>
                      </div>
                      <div className="flex items-center justify-center gap-3">
                        <span className="text-[12px] font-normal text-[#667085]">
                          {advertiser?.industry}
                        </span>
                        <p className="text-[14px] sm:block hidden font-normal text-[#667085]">
                          {advertiser?.companyWebsite}
                        </p>
                      </div>
                      <p className="text-[14px] sm:hidden block font-normal text-[#667085]">
                        {advertiser?.companyWebsite}
                      </p>
                    </div>
                  </div>

                  {!hideEditButton && (
                    <button
                      type="button"
                      className="border-bgBlue border text-bgBlue w-[163px] text-sm font-semibold px-[10px] py-[10px] rounded-lg flex items-center justify-center mt-[12px] space-x-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditAdvertiser(advertiser);
                      }}
                    >
                      <Pencil className="w-4 h-4" />
                      <span>Edit advertiser</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setCreateAdvertiser(true)}
              className={`${button_hide} items-center w-full justify-center gap-2 bg-bgBlue hover:bg-white border border-bgBlue hover:text-bgBlue text-white text-[16px] font-semibold px-4 py-[6px] rounded-lg transition-colors`}
            >
              <Plus className="w-4 h-4" />
              <span>Create advertiser</span>
            </button>
          </div>
        )}
      </div>

      {/* Create Advertiser Modal */}
      <AnimatePresence>
        {createAdvertiser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="bg-white w-[400px] p-6 rounded-lg shadow-lg"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Add Advertiser</h2>
                <button
                  type="button"
                  onClick={() => {
                    setCreateAdvertiser(false);
                    createAdvertiserFormik.resetForm();
                    if (onCreateClose) onCreateClose();
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✖
                </button>
              </div>
              <form onSubmit={handleCreateSubmit} method="post" action="#">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Company Name</label>
                    <input
                      type="text"
                      name="companyName"
                      placeholder="Enter company name"
                      value={createAdvertiserFormik.values.companyName}
                      onChange={createAdvertiserFormik.handleChange}
                      onBlur={createAdvertiserFormik.handleBlur}
                      className={`w-full py-[10px] px-[13px] sm:mt-[4px] mt-0 text-sm font-medium outline-none border border-borderColor rounded-[9px] focus:border-[2px] focus:ring-bgFocusBlue focus:border-bgFocusBlue ${
                        createAdvertiserFormik.errors.companyName &&
                        createAdvertiserFormik.touched.companyName
                          ? "border-red-600"
                          : ""
                      }`}
                      style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                    />
                    {createAdvertiserFormik.errors.companyName &&
                      createAdvertiserFormik.touched.companyName && (
                        <p className="error_text">
                          {createAdvertiserFormik.errors.companyName}
                        </p>
                      )}
                  </div>
                  <div>
                    <label className="text-sm font-medium">
                      Company Website
                    </label>
                    <input
                      type="text"
                      name="companyWebsite"
                      placeholder="http://www.yourbrand.com"
                      value={createAdvertiserFormik.values.companyWebsite}
                      onChange={createAdvertiserFormik.handleChange}
                      onBlur={createAdvertiserFormik.handleBlur}
                      className={`w-full py-[10px] px-[13px] sm:mt-[4px] mt-0 text-sm font-medium outline-none border border-borderColor rounded-[9px] focus:border-[2px] focus:ring-bgFocusBlue focus:border-bgFocusBlue ${
                        createAdvertiserFormik.errors.companyWebsite &&
                        createAdvertiserFormik.touched.companyWebsite
                          ? "border-red-600"
                          : ""
                      }`}
                      style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                    />
                    {createAdvertiserFormik.errors.companyWebsite &&
                      createAdvertiserFormik.touched.companyWebsite && (
                        <p className="error_text">
                          {createAdvertiserFormik.errors.companyWebsite}
                        </p>
                      )}
                  </div>
                  <div>
                    <StrategyDropdown
                      label="Industry"
                      placeholder="Choose an industry"
                      options={industries}
                      selectedValue={createAdvertiserFormik.values.industry}
                      onSelect={(value) => {
                        createAdvertiserFormik.setFieldValue("industry", value);
                      }}
                      className={`${
                        createAdvertiserFormik.errors.industry &&
                        createAdvertiserFormik.touched.industry
                          ? "border-red-600"
                          : ""
                      }`}
                    />
                    {createAdvertiserFormik.errors.industry &&
                      createAdvertiserFormik.touched.industry && (
                        <p className="error_text">
                          {createAdvertiserFormik.errors.industry}
                        </p>
                      )}
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter email"
                      value={createAdvertiserFormik.values.email}
                      onChange={createAdvertiserFormik.handleChange}
                      onBlur={createAdvertiserFormik.handleBlur}
                      className={`w-full py-[10px] px-[13px] sm:mt-[4px] mt-0 text-sm font-medium outline-none border border-borderColor rounded-[9px] focus:border-[2px] focus:ring-bgFocusBlue focus:border-bgFocusBlue ${
                        createAdvertiserFormik.errors.email &&
                        createAdvertiserFormik.touched.email
                          ? "border-red-600"
                          : ""
                      }`}
                      style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                    />
                    {createAdvertiserFormik.errors.email &&
                      createAdvertiserFormik.touched.email && (
                        <p className="error_text">
                          {createAdvertiserFormik.errors.email}
                        </p>
                      )}
                  </div>
                </div>
                <div className="flex justify-end space-x-2 mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setCreateAdvertiser(false);
                      createAdvertiserFormik.resetForm();
                      if (onCreateClose) onCreateClose();
                    }}
                    className="px-4 py-2 bg-gray-300 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleCreateButtonClick}
                    disabled={
                      isCreateAdvertiserLoading ||
                      !createAdvertiserFormik.isValid
                    }
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:bg-blue-400"
                  >
                    {isCreateAdvertiserLoading ? (
                      <span className="loader"></span>
                    ) : (
                      "Create"
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Advertiser Modal */}
      <AnimatePresence>
        {editAdvertiser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="bg-white max-w-[700px] w-full p-6 rounded-lg shadow-lg"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Edit Advertiser</h2>
                <button
                  type="button"
                  onClick={() => setEditAdvertiser(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✖
                </button>
              </div>
              <form onSubmit={handleEditSubmit} method="post" action="#">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Company Name</label>
                    <input
                      type="text"
                      name="industryName"
                      placeholder="Enter name"
                      value={editAdvertiserFormik.values.industryName}
                      onChange={editAdvertiserFormik.handleChange}
                      onBlur={editAdvertiserFormik.handleBlur}
                      className={`w-full py-[10px] px-[13px] sm:mt-[4px] mt-0 text-sm font-medium outline-none border border-borderColor rounded-[9px] focus:border-[2px] focus:ring-bgFocusBlue focus:border-bgFocusBlue ${
                        editAdvertiserFormik.errors.industryName &&
                        editAdvertiserFormik.touched.industryName
                          ? "border-red-600"
                          : ""
                      }`}
                      style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                    />
                    {editAdvertiserFormik.errors.industryName &&
                      editAdvertiserFormik.touched.industryName && (
                        <p className="error_text">
                          {editAdvertiserFormik.errors.industryName}
                        </p>
                      )}
                  </div>
                  <div>
                    <StrategyDropdown
                      label="Industry"
                      placeholder="Choose an industry"
                      options={industries}
                      selectedValue={editAdvertiserFormik.values.industry}
                      // onSelect={(value) =>
                      //   editAdvertiserFormik.setFieldValue(
                      //     "industry",
                      //     value.sectorDescription
                      //   )
                      // }
                      onSelect={(value) => {
                        editAdvertiserFormik.setFieldValue("industry", value);
                      }}
                      showIcons={true}
                      className={`${
                        editAdvertiserFormik.errors.industry &&
                        editAdvertiserFormik.touched.industry
                          ? "border-red-600"
                          : ""
                      }`}
                    />
                    {editAdvertiserFormik.errors.industry &&
                      editAdvertiserFormik.touched.industry && (
                        <p className="error_text">
                          {editAdvertiserFormik.errors.industry}
                        </p>
                      )}
                  </div>
                  <div>
                    <label className="text-sm font-medium">
                      Company Website
                    </label>
                    <input
                      type="text"
                      name="industryWebsite"
                      placeholder="www.yourbrand.com"
                      value={editAdvertiserFormik.values.industryWebsite}
                      onChange={editAdvertiserFormik.handleChange}
                      onBlur={editAdvertiserFormik.handleBlur}
                      className={`w-full py-[10px] px-[13px] sm:mt-[4px] mt-0 text-sm font-medium outline-none border border-borderColor rounded-[9px] focus:border-[2px] focus:ring-bgFocusBlue focus:border-bgFocusBlue ${
                        editAdvertiserFormik.errors.industryWebsite &&
                        editAdvertiserFormik.touched.industryWebsite
                          ? "border-red-600"
                          : ""
                      }`}
                      style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                    />
                    {editAdvertiserFormik.errors.industryWebsite &&
                      editAdvertiserFormik.touched.industryWebsite && (
                        <p className="error_text">
                          {editAdvertiserFormik.errors.industryWebsite}
                        </p>
                      )}
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter email"
                      value={editAdvertiserFormik.values.email}
                      onChange={editAdvertiserFormik.handleChange}
                      onBlur={editAdvertiserFormik.handleBlur}
                      className={`w-full py-[10px] px-[13px] sm:mt-[4px] mt-0 text-sm font-medium outline-none border border-borderColor rounded-[9px] focus:border-[2px] focus:ring-bgFocusBlue focus:border-bgFocusBlue ${
                        editAdvertiserFormik.errors.email &&
                        editAdvertiserFormik.touched.email
                          ? "border-red-600"
                          : ""
                      }`}
                      style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                    />
                    {editAdvertiserFormik.errors.email &&
                      editAdvertiserFormik.touched.email && (
                        <p className="error_text">
                          {editAdvertiserFormik.errors.email}
                        </p>
                      )}
                  </div>

                  <div className="w-full space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Advertiser ID
                      </label>
                      <div className="relative mt-1">
                        <input
                          type="text"
                          value={editAdvertiser?.id || ""}
                          placeholder="Advertiser ID"
                          readOnly
                          className="w-full py-[10px] px-[13px] border rounded-lg bg-gray-100 text-gray-500"
                        />
                        <button
                          onClick={handleCopy}
                          type="button"
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 px-[21px] py-[6px] bg-bgFocusBlue text-white rounded-md text-sm"
                        >
                          {copied ? "Copied!" : "Copy"}
                        </button>
                      </div>
                    </div>
                    {!editAdvertiser?.type && (
                      <div className="p-4 border border-gray-300 rounded-lg bg-gray-100 flex flex-col items-start">
                        {/* <p className="text-sm text-gray-600">
                        {editAdvertiser
                          ? "You cannot delete an advertiser while it is still being used in a campaign."
                          : "Deleting this advertiser will remove all associated data."}
                      </p> */}
                        <button
                          type="button"
                          onClick={() => setShowDeleteConfirm(true)}
                          // disabled={editAdvertiser} // Disable if part of a campaign
                          className={`mt-2 px-4 py-2 rounded-lg text-white text-sm font-semibold ${
                            editAdvertiser
                              ? "bg-red-400 "
                              : "bg-red-600 hover:bg-red-700"
                          }`}
                        >
                          Delete advertiser
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex justify-end space-x-2 mt-6">
                  <button
                    type="button"
                    onClick={() => setEditAdvertiser(null)}
                    className="px-4 py-2 bg-gray-300 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleEditButtonClick}
                    disabled={
                      isUpdateAdvertiserLoading || !editAdvertiserFormik.isValid
                    }
                    className="px-4 py-2 bg-bgFocusBlue text-white rounded-lg disabled:bg-blue-400"
                  >
                    {isUpdateAdvertiserLoading ? (
                      <span className="loader"></span>
                    ) : (
                      "Save"
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="bg-white w-[400px] p-6 rounded-lg shadow-lg"
            >
              <h2 className="text-lg font-semibold mb-4">Confirm Deletion</h2>
              <p className="text-sm text-gray-600 mb-6">
                Are you sure you want to delete the advertiser "
                {editAdvertiser?.companyName}"? This action cannot be undone.
              </p>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-4 py-2 bg-gray-300 rounded-lg text-gray-700 hover:bg-gray-400"
                >
                  No
                </button>
                <button
                  type="button"
                  onClick={handleDeleteAdvertiser}
                  disabled={isDeleteAdvertiserLoading}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-red-400"
                >
                  {isDeleteAdvertiserLoading ? (
                    <span className="loader"></span>
                  ) : (
                    "Yes"
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Advertiser;
