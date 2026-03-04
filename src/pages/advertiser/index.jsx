import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import Image from "next/image";
import Advertiser from "@/components/SignupLocalStepsComponents/CampaignSubComponents/Advertiser";
import SideBar from "@/components/Layout/SideBar";
import { CallGetAllAdvertisersApi } from "@/store/advertiserApi-Slice";
import { useDispatch, useSelector } from "react-redux";
import LoadingScreen from "@/components/skeleton/LoadingScreen";
import {} from "framer-motion";
import Pagination from "@/components/CommonComponents/Pagination";

const index = ({
  onSave,
  onCancel,
  formDataHandler,
  formData,
  block,
  border,
  flex,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("Advertisers");
  const [selectedAdvertiser, setSelectedAdvertiser] = useState(null);
  const [tracking, setTracking] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [totalItems, setTotalItems] = useState(0);
  const dispatch = useDispatch();
  const { getAllAdvertisersData, isGetAllAdvertisersLoading } = useSelector(
    (state) => state.advertiserApi
  );

  useEffect(() => {
    // calculate offset for API (offSet expected in payload)
    const offSet = (currentPage - 1) * itemsPerPage;
    dispatch(CallGetAllAdvertisersApi({ offSet, limit: itemsPerPage }));
  }, [currentPage, itemsPerPage, dispatch]);

  useEffect(() => {
    // derive total items from response (check multiple possible keys)
    if (!getAllAdvertisersData) return;
    const data = getAllAdvertisersData;
    const total =
      data.total ??
      data.count ??
      data.totalRecords ??
      data.total_count ??
      (Array.isArray(data.advertiser) ? data.advertiser.length : undefined);
    setTotalItems(
      typeof total === "number"
        ? total
        : Array.isArray(data.advertiser)
        ? data.advertiser.length
        : 0
    );
  }, [getAllAdvertisersData]);

  // derive advertisers array and slice for current page (client-side slice fallback)
  const advertisersArray = Array.isArray(getAllAdvertisersData)
    ? getAllAdvertisersData
    : getAllAdvertisersData?.advertiser ?? [];
  const offSet = (currentPage - 1) * itemsPerPage;
  const displayedAdvertisers = advertisersArray.slice(
    offSet,
    offSet + itemsPerPage
  );

  return (
    <>
      <div className="flex h-screen bg-gray-50">
        {/* Sidebar */}
        <SideBar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          activeTab={activeTab}
        />

        {/* Main Content */}
        <div
          className={`flex-1 flex flex-col h-full bg-white mr-4 mt-4 ${
            sidebarOpen ? "ml-4" : "ml-4"
          } transition-all duration-300`}
        >
          <div className="flex-1 overflow-y-auto mt-[12px] mr-4 no-scrollbar pb-2">
            <div className="w-full flex flex-col min-h-full bg-white rounded-lg">
              <div className="border-b border-gray-200 p-6 flex items-center justify-between">
                <div className="w-full flex items-start flex-col">
                  <h1 className="text-2xl font-bold mb-2">Advertisers</h1>
                  <p className="text-gray-600">
                    Manage your brand or clients by listing them as separate
                    Advertisers within your account.
                  </p>
                </div>

                <div className="flex items-center space-x-2 w-[230px]">
                  <button
                    type="button"
                    onClick={() => setCreateOpen(true)}
                    className="bg-bgBlue w-full text-white text-sm font-semibold px-[20px] py-[10px] rounded-lg flex items-center justify-center mt-[12px] space-x-3"
                  >
                    <Image
                      src="/img/create.png"
                      alt="Create"
                      width={16}
                      height={16}
                      className="size-[14px]"
                    />
                    <span>Add advertiser</span>
                  </button>
                </div>
              </div>
              <div className="px-[10px] py-[10px] ">
                <Advertiser
                  setSelectedAdvertiser={setSelectedAdvertiser}
                  hideEditButton={true}
                  openCreate={createOpen}
                  listView={true}
                  onCreateClose={() => setCreateOpen(false)}
                  button_hide="hidden"
                  block_heading="hidden"
                  dropdow_h="h-auto"
                  advertisers={displayedAdvertisers}
                  currentPage={currentPage}
                  itemsPerPage={itemsPerPage}
                />
              </div>
            </div>
          </div>

          {/* Fixed pagination at bottom center of screen */}
          <div className="sticky bottom-0 z-40 bg-gray-50 py-2 shadow-lg w-[calc(100%-24px)]">
            <div className="flex justify-center">
              <Pagination
                currentPage={currentPage}
                totalItems={totalItems}
                itemsPerPage={itemsPerPage}
                onPageChange={setCurrentPage}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default index;
