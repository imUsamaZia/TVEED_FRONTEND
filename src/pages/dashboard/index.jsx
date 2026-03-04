import { useState } from "react";
import Image from "next/image";
import BannerHeading from "@/components/CommonComponents/BannerHeading";
import { CalendarIcon } from "@heroicons/react/24/outline";
import { useRouter, useSearchParams } from "next/navigation";
import { faqs } from "../../data/data";
import Link from "next/link";

import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { CallGetAllCampaignsApi } from "@/store/campaignApi-Slice";
import LoadingScreen from "@/components/skeleton/LoadingScreen";
import { toast } from "react-toastify";
import { campaignList } from "@/api/Campaign/campaign";
import Cookies from "js-cookie";
import { ArrowLeft } from "lucide-react";
import Pagination from "@/components/CommonComponents/Pagination";
import { createStrategy, updateStrategy } from "@/api/Strategy/strategy.api";
import { getStrategyByCampaignId } from "@/api/Strategy/strategy.api";
import { getStrategyById } from "@/api/Strategy/strategy.api";
const Dashboard = ({ onCancel, onSave, formData }) => {
  const router = useRouter();
  const token = Cookies.get("token");

  const [openIndex, setOpenIndex] = useState(null);

  const [campaigns, setCampaigns] = useState([]);
  const [campaignMedia, setCampaignMedia] = useState({});
  const [loadingCampaigns, setLoadingCampaigns] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const searchParams = useSearchParams();
  const faqOnly = searchParams.get("faqOnly") === "true";
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const toggleFAQ = (index) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  const handleCancel = () => {
    router.back();
  };
  const fetchCampaigns = async (page = 1) => {
    setLoadingCampaigns(true);
    const token = Cookies.get("token");
    const offSet = (page - 1) * itemsPerPage;
    const payload = {
      offSet: offSet,
      limit: itemsPerPage,
    };
    const results = await campaignList(token, payload);

    if (/^4\d{2}$/.test(results?.status)) {
      toast.error(results?.data?.data?.results?.error);
    } else if (/^2\d{2}$/.test(results?.status)) {
      const resResults = results.data?.data?.results || {};
      const fetchedCampaigns = resResults.compaign || [];
      setCampaigns(fetchedCampaigns);

      try {
        const medias = await Promise.all(
          fetchedCampaigns.map(async (c) => {
            try {
              const payload = {
                compaignId: c.id || c.compaignId || c.compaign_id,
              };
              const resp = await getStrategyByCampaignId(token, payload);
              if (/^2\d{2}$/.test(resp?.status)) {
                const strategies = resp.data?.data?.results?.strategy || [];
                const firstStrategy = strategies[0];
                let firstMedia =
                  firstStrategy?.videoUrl && firstStrategy.videoUrl[0];

                if ((!firstMedia || !firstMedia.url) && firstStrategy?.id) {
                  try {
                    const resp2 = await getStrategyById(token, {
                      id: firstStrategy.id,
                    });
                    if (/^2\d{2}$/.test(resp2?.status)) {
                      const strategyFull =
                        resp2.data?.data?.results ||
                        resp2.data?.data?.results?.strategy ||
                        resp2.data?.data?.results?.strategies ||
                        {};
                      firstMedia =
                        strategyFull?.videoUrl && strategyFull.videoUrl[0];
                      console.log(
                        "Fetched full strategy for media:",
                        firstMedia
                      );
                    }
                  } catch (e) {
                    // ignore
                  }
                }

                if (firstMedia) {
                  const url =
                    firstMedia.url || firstMedia.externalCreativeUrl || null;
                  console.log("Fetched media for campaign", c.id, ":", url);
                  const isVideo = url ? /\.(mp4|mov)(\?|$)/i.test(url) : false;
                  console.log("Media type is video:", isVideo);
                  return { id: c.id, url, type: isVideo ? "video" : "image" };
                }
              }
            } catch (e) {
              console.error("Error fetching strategy for campaign", c.id, e);
            }
            return { id: c.id, url: null, type: null };
          })
        );

        const mediaMap = {};
        medias.forEach((m) => {
          if (!m || !m.id) return;
          mediaMap[m.id] = { url: m.url, type: m.type };
          mediaMap[`compaignId_${m.id}`] = { url: m.url, type: m.type };
          mediaMap[`compaign_id_${m.id}`] = { url: m.url, type: m.type };
        });
        console.log("Fetched campaign media:", mediaMap);
        setCampaignMedia(mediaMap);
      } catch (e) {
        console.error("Error fetching campaign media:", e);
      }

      const totalCount =
        resResults.recordsCount ??
        resResults.totalRecords ??
        resResults.totalCount ??
        resResults.total ??
        resResults.count ??
        resResults.totalItems ??
        (resResults.compaign ? resResults.compaign.length : 0);

      setTotalItems(Number(totalCount) || 0);
      setCurrentPage(page);
    }

    setLoadingCampaigns(false);
  };

  useEffect(() => {
    fetchCampaigns(currentPage);
  }, []);
  const handlePageChange = (page) => {
    setCurrentPage(page);
    fetchCampaigns(page);
  };
  const editCampaign = (id) => {
    router.push(`/campaign?id=${id}&update=true`);
  };

  useEffect(() => {
    try {
      let data = null;
      if (formData && formData.BasicInformation) {
        data = formData;
      } else {
        const localData = localStorage.getItem("formData");
        if (localData) {
          data = JSON.parse(localData);
        } else {
          const cookieData = Cookies.get("TeevdData");
          if (cookieData) {
            data = JSON.parse(cookieData);
          }
        }
      }
      if (data && data.BasicInformation) {
        const fullName = `${data.BasicInformation.firstName || ""} ${
          data.BasicInformation.lastName || ""
        }`.trim();
        const userData = Cookies.get("TeevdData");
        const parsedData = userData ? JSON.parse(userData) : {};
        const email = parsedData?.email || "guest@example.com";
        const phone = data.BasicInformation.phoneNumber || "";

        setUserName(fullName);
        setUserEmail(email);
        setUserPhone(phone);
      }
    } catch (error) {
      console.error("Error reading user data:", error);
    }
  }, [formData]);
  const formatPhoneNumber = (phone) => {
    if (!phone) return "";
    const cleaned = phone.replace(/\D/g, ""); // Remove non-digits
    return cleaned.startsWith("1") ? `+${cleaned}` : `+1${cleaned}`;
  };

  const calendlyUrl = `https://calendly.com/prodatamedia?hide_landing_page_details=1&hide_gdpr_banner=1${
    userName ? `&name=${encodeURIComponent(userName)}` : ""
  }${userEmail ? `&email=${encodeURIComponent(userEmail)}` : ""}${
    userPhone ? `&a1=${encodeURIComponent(formatPhoneNumber(userPhone))}` : ""
  }`;

  return (
    <>
      <div className="w-full mx-auto flex items-center justify-center flex-col mt-6 max-w-[980px]">
        {!faqOnly && (
          <div className="w-full">
            <div className="w-full flex items-center justify-center sm:gap-[17px] gap-[12px] sm:mb-[35px] mb-[25px]">
              <div className="text-start w-full ">
                <h1 className="sm:text-[24px]  text-[21px]  font-semibold text-h1 sm:leading-[30px] leading-[20px]">
                  Campaigns
                </h1>
                <p className=" sm:text-[14px] text-[12px] mt-[6px] sm:mt-0 leading-[14px] sm:leading-[20px] font-normal text-textColor">
                  Create campaigns and deliver your ads across channels.
                </p>
              </div>
            </div>
            {loadingCampaigns ? (
              <LoadingScreen />
            ) : campaigns.length === 0 ? (
              <div
                className="w-full flex items-center justify-center p-8 bg-white rounded-[10px] mb-6"
                style={{ boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)" }}
              >
                <p className="text-lg text-gray-500">No records found</p>
              </div>
            ) : (
              campaigns.map(
                ({
                  id,
                  compaignName,
                  compaignStartDate,
                  compaignEndDate,
                  compaignBudget,
                  budget,
                }) => (
                  <div
                    key={id}
                    className="w-full flex items-center bg-white rounded-[10px] justify-center flex-col mb-6 p-4"
                    style={{ boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)" }}
                  >
                    <div
                      className="w-full mx-auto border border-borderColor mb-[20px] rounded-lg flex items-center sm:px-[34px] px-[12px] sm:py-[36px] py-[13px] justify-center flex-col gap-[32px]"
                      style={{ boxShadow: "0 1px 4px 0 rgb(0 0 0 / 0.05)" }}
                    >
                      {/* Desktop View */}
                      <div className="sm:flex hidden items-center w-full justify-center gap-5 rounded-lg">
                        <div className="flex items-center space-x-4">
                          {campaignMedia[id] && campaignMedia[id].url ? (
                            campaignMedia[id].type === "video" ? (
                              <video
                                src={campaignMedia[id].url}
                                width={149}
                                height={142}
                                className="w-[249px] h-[162px] object-cover rounded"
                                controls
                                playsInline
                                muted
                              />
                            ) : (
                              <img
                                src={campaignMedia[id].url}
                                alt="creative"
                                width={149}
                                height={142}
                                className="w-[249px] h-[162px] object-cover rounded"
                              />
                            )
                          ) : (
                            <Image
                              src="/img/Container.png"
                              alt="Check"
                              width={149}
                              height={142}
                              className="w-[249px] h-[162px] object-cover rounded"
                              // style={{ width: "auto", height: "auto" }}
                            />
                          )}
                        </div>
                        <div className="w-full flex items-start justify-between flex-col gap-[23px]">
                          <div className="w-full flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <h3 className="text-base font-semibold text-headingColor">
                                {compaignName}
                              </h3>
                            </div>
                            <div className="flex items-center">
                              <div className="flex space-x-2 mr-[13px]">
                                <button
                                  className="text-sm font-semibold bg-textBlue py-[10px] px-[16px] text-white rounded-lg "
                                  style={{
                                    boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)",
                                  }}
                                  onClick={() => editCampaign(id)}
                                >
                                  Edit Campaign
                                </button>
                              </div>
                            </div>
                          </div>
                          <div className="flex w-full items-center space-x-2 text-gray-500">
                            <CalendarIcon className="size-[20px]" />
                            <span className="text-sm text-[#64748B]">
                              {compaignStartDate}
                            </span>
                            <Image
                              src="/img/right_arrow.png"
                              alt="Check"
                              width={16}
                              height={16}
                              className="size-[14px]"
                            />
                            <CalendarIcon className="size-[20px]" />
                            <span className="text-sm text-[#64748B]">
                              {compaignEndDate}
                            </span>
                          </div>
                          <div className="grid grid-cols-3 w-full sm:grid-cols-6 gap-4"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              )
            )}
            <div className="flex justify-center">
              <Pagination
                currentPage={currentPage}
                totalItems={totalItems}
                itemsPerPage={itemsPerPage}
                onPageChange={handlePageChange}
              />
            </div>
            <div className="flex mt-[23px] sm:mb-[34px] mb-[19px] w-full justify-start">
              {/* Create Button */}
              <Link
                href={"/campaign"}
                className="bg-bgBlue text-white text-sm font-semibold px-[20px] py-[10px] rounded-lg flex items-center space-x-3 "
              >
                <Image
                  src="/img/create.png"
                  alt="Check"
                  width={16}
                  height={16}
                  className="w-[17px] h-[17px]"
                />
                <span>Create campaign</span>
              </Link>
            </div>
            <div
              className="w-full flex items-center my-[36px] bg-white  rounded-[10px] justify-center  flex-col"
              style={{ boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)" }}
            >
              <div className="w-full mx-auto flex items-center sm:px-[34px] px-[16px] py-[16px] justify-center flex-col gap-[32px]">
                <div className="w-full">
                  {/* Need help section */}
                  <div className="flex items-center justify-between">
                    <div className="">
                      <h3 className="font-semibold sm:text-lg text-sm text-[#0F172A]">
                        Need help?
                      </h3>
                      <h3 className="font-semibold sm:text-lg text-sm text-[#0F172A]">
                        Talk to a TV expert
                      </h3>
                    </div>
                    <a
                      href={calendlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center outline-none space-x-2 sm:px-4 px-[10px] sm:py-2 py-[6px] bg-transparent border border-[#00508D] rounded-lg"
                    >
                      <Image
                        src="/img/Book_call.png"
                        alt="Check"
                        width={16}
                        height={16}
                        className="sm:size-[19px] size-[14px]"
                      />
                      <p className="text-[#00508D] sm:text-sm text-[10px] font-semibold">
                        Book a call
                      </p>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        {/* FQA Section */}
        <div
          className="w-full flex items-center bg-white rounded-[10px] justify-center flex-col"
          style={{ boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)" }}
        >
          <div className="w-full mx-auto mb-[20px] flex items-center sm:px-[34px] px-[16px] py-[16px] justify-center flex-col gap-[32px]">
            <div className="w-full">
              <div className="flex justify-between items-center mb-4">
                <h3 className="sm:text-xl text-[15px] font-semibold text-[#0F172A]">
                  Frequently asked questions
                </h3>
              </div>
              <hr className="w-full h-[1px] bg-borderColor" />
              <ul className="divide-y divide-borderColor">
                {faqs.map((faq, index) => (
                  <li key={index} className="py-4">
                    <button
                      className="w-full flex justify-between items-center"
                      onClick={() => toggleFAQ(index)}
                    >
                      <div className="flex items-start flex-col">
                        <p className="font-medium sm:text-sm text-start text-[12px] text-headingColor">
                          {faq.question}
                        </p>
                        <p className="sm:text-sm font-normal text-[10px] text-[#667085]">
                          {faq.time}
                        </p>
                      </div>
                      <Image
                        src={
                          openIndex === index
                            ? "/img/arrow_down.png"
                            : "/img/right_icon.png"
                        }
                        alt="Toggle"
                        width={16}
                        height={16}
                        className="size-[18px] "
                      />
                    </button>
                    {openIndex === index && (
                      <div className="mt-2 text-sm text-gray-600">
                        {faq.answer}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
