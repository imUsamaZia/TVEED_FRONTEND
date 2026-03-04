import { useEffect, useState } from "react";
import Image from "next/image";
import BannerHeading from "@/components/CommonComponents/BannerHeading";
import { useRouter } from "next/router";
import { getCampaignById } from "@/api/Campaign/campaign";
import Cookies from "js-cookie";

const Summary = ({ onCancel, onSave, formData, StrategyArray }) => {
  const token = Cookies.get("token");
  const [campaignData, setCampaignData] = useState({});
  const router = useRouter();
  const { campaignId } = router?.query;

  const getAndSetCampaign = async () => {
    const payload = { id: campaignId };
    const results = await getCampaignById(token, payload);
    if (/^2\d{2}$/.test(results?.status)) {
      setCampaignData(results.data.data.results.compaign);
    }
  };

  useEffect(() => {
    if (campaignId) getAndSetCampaign();
  }, [campaignId]);

  console.log("StrategyArray in Summary:", StrategyArray);
  console.log("campaignData in Summary:", campaignData);
  console.log("formData in Summary:", formData);
  console.log("campaignId", campaignId);

  const formatTimeRange = (slot) => `${slot.start} – ${slot.end}`;

  const formatDayParting = (dayParting) => {
    if (!dayParting || Object.keys(dayParting).length === 0)
      return "No day parting set";

    const dayNames = {
      monday: "Monday",
      tuesday: "Tuesday",
      wednesday: "Wednesday",
      thursday: "Thursday",
      friday: "Friday",
      saturday: "Saturday",
      sunday: "Sunday",
    };

    return Object.keys(dayParting)
      .filter((day) => dayParting[day]?.length > 0)
      .map((day) => {
        const slots = dayParting[day].map(formatTimeRange).join(", ");
        return `<strong>${dayNames[day]}</strong>: ${slots}`;
      })
      .join(" | ");
  };

  return (
    <div className="w-full mx-auto flex items-center justify-center flex-col mt-6 max-w-[980px]">
      <BannerHeading
        onCancel={onCancel}
        headeing="Campaign summary"
        text="Review carefully your campaign details and strategies."
        onClick={onCancel}
      />

      <div className="w-full flex items-center bg-white rounded-xl justify-center flex-col shadow-lg">
        <div className="w-full mx-auto rounded-lg flex items-center justify-center flex-col gap-8 p-6">
          {/* Campaign Details */}
          <div className="w-full mt-4">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">
              Campaign Details
            </h2>
            <div className="border rounded-xl p-6 bg-gray-50 shadow-sm hover:shadow-md transition-all duration-300">
              <h3 className="text-xl font-semibold text-blue-700 mb-4">
                {campaignData?.compaignName || "N/A"}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                <p>
                  <strong>Goal:</strong> {campaignData?.compaignGoal || "N/A"}
                </p>
                <p>
                  <strong>Budget Type:</strong>{" "}
                  {campaignData?.compaignBudget || "N/A"}
                </p>
                <p>
                  <strong>Budget:</strong> ${campaignData?.budget || 0} / day
                </p>
                <p>
                  <strong>Estimate Type:</strong>{" "}
                  {campaignData?.compaignEstimate || "N/A"}
                </p>
                <p className="col-span-2">
                  <strong>Duration:</strong> {campaignData?.compaignStartDate} →{" "}
                  {campaignData?.compaignEndDate}
                </p>
              </div>

              {campaignData?.advertiserDetail && (
                <div className="mt-5 bg-white rounded-lg p-5 border shadow-inner">
                  <h4 className="font-semibold text-purple-700 mb-3">
                    Advertiser Details
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <p>
                      <strong>Company:</strong>{" "}
                      {campaignData.advertiserDetail.companyName}
                    </p>
                    <p>
                      <strong>Industry:</strong>{" "}
                      {campaignData.advertiserDetail.industry}
                    </p>
                    {campaignData.advertiserDetail.companyWebsite && (
                      <p className="col-span-2">
                        <strong>Website:</strong>{" "}
                        <a
                          href={campaignData.advertiserDetail.companyWebsite}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 underline hover:text-blue-800"
                        >
                          {campaignData.advertiserDetail.companyWebsite}
                        </a>
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Strategies */}
          {/* Strategies Section - Show ONLY the first strategy */}
          {StrategyArray && StrategyArray.length > 0 && (
            <div className="w-full mt-10">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">
                Strategy
              </h2>

              {/* Only render StrategyArray[0] */}
              {(() => {
                const strategy = StrategyArray[0]; // First strategy only
                return (
                  <div className="border rounded-xl p-6 bg-white shadow-md hover:shadow-lg transition-all">
                    <h3 className="text-xl font-semibold text-indigo-700 mb-5">
                      {strategy.strategyName || "Strategy 1"}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
                      {/* All your existing fields - same as before */}
                      {strategy.Bidding && (
                        <p>
                          <strong>Bidding:</strong> {strategy.Bidding}
                        </p>
                      )}
                      {strategy.selectedEstimate && (
                        <p>
                          <strong>Estimate:</strong> {strategy.selectedEstimate}
                        </p>
                      )}
                      {strategy.AdFrequencyPerHouseHold && (
                        <p>
                          <strong>Frequency Cap:</strong>{" "}
                          {strategy.AdFrequencyPerHouseHold}x per household
                        </p>
                      )}

                      {strategy.demographics?.age?.length > 0 && (
                        <p>
                          <strong>Age:</strong>{" "}
                          {strategy.demographics.age.join(", ")}
                        </p>
                      )}
                      {strategy.demographics?.gender?.length > 0 && (
                        <p>
                          <strong>Gender:</strong>{" "}
                          {strategy.demographics.gender.join(", ")}
                        </p>
                      )}

                      {strategy.Audiences?.length > 0 && (
                        <div className="md:col-span-2">
                          <strong>Audience Criteria:</strong>
                          <ul className="list-disc list-inside mt-1 text-gray-600">
                            {strategy.Audiences.map((a, i) => (
                              <li key={i}>{a}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {strategy.Language && strategy.Language[0] !== "Any" && (
                        <p>
                          <strong>Languages:</strong>{" "}
                          {strategy.Language.join(", ")}
                        </p>
                      )}

                      {strategy.EstimatedHouseHoldIncome?.length > 0 && (
                        <p>
                          <strong>Income:</strong>{" "}
                          {strategy.EstimatedHouseHoldIncome.join(", ")}
                        </p>
                      )}

                      {strategy.EstimatedHouseHoldNetWorth?.length > 0 && (
                        <p>
                          <strong>Net Worth:</strong>{" "}
                          {strategy.EstimatedHouseHoldNetWorth.join(", ")}
                        </p>
                      )}

                      {/* Day Parting - Clean & Beautiful */}
                      {strategy.day_parting &&
                        Object.keys(strategy.day_parting).length > 0 && (
                          <div className="md:col-span-2 lg:col-span-3 bg-blue-50 p-4 rounded-lg border border-blue-200">
                            <strong>Day & Time Targeting:</strong>
                            <p
                              className="mt-2 text-sm leading-relaxed text-gray-700"
                              dangerouslySetInnerHTML={{
                                __html: formatDayParting(strategy.day_parting),
                              }}
                            />
                          </div>
                        )}

                      {/* Location Targeting */}
                      {strategy.AudienceLocation && (
                        <div className="md:col-span-2 lg:col-span-3 bg-green-50 p-4 rounded-lg border border-green-200">
                          <strong>
                            Location Targeting ({strategy.AudienceLocation.type}
                            ):
                          </strong>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3 text-sm">
                            {strategy.AudienceLocation.states?.length > 0 && (
                              <div>
                                <span className="font-medium text-green-700">
                                  States:
                                </span>{" "}
                                {strategy.AudienceLocation.states.join(", ")}
                              </div>
                            )}
                            {strategy.AudienceLocation.cities?.length > 0 && (
                              <div>
                                <span className="font-medium text-green-700">
                                  Cities:
                                </span>{" "}
                                {strategy.AudienceLocation.cities.join(", ")}
                              </div>
                            )}
                            {strategy.AudienceLocation.counties?.length > 0 && (
                              <div>
                                <span className="font-medium text-green-700">
                                  Counties:
                                </span>{" "}
                                {strategy.AudienceLocation.counties.join(", ")}
                              </div>
                            )}
                            {strategy.AudienceLocation.zipCode && (
                              <div>
                                <span className="font-medium text-green-700">
                                  Zip:
                                </span>{" "}
                                {strategy.AudienceLocation.zipCode}
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {strategy.Inventory?.length > 0 && (
                        <p>
                          <strong>Inventory:</strong>{" "}
                          {strategy.Inventory.join(", ")}
                        </p>
                      )}

                      {(strategy.BidFloor || strategy.BidCeiling) && (
                        <p>
                          <strong>Bid Range:</strong> ${strategy.BidFloor || 0}{" "}
                          – ${strategy.BidCeiling || 0} CPM
                        </p>
                      )}

                      <div className="md:col-span-2">
                        <strong>Flight Dates:</strong> {strategy.startDate} (
                        {strategy.startTime}) → {strategy.endDate} (
                        {strategy.endTime})
                      </div>
                    </div>

                    {/* Video Creatives */}
                    {strategy.videoUrl?.length > 0 && (
                      <div className="mt-6 border-t pt-6">
                        <strong>Creatives ({strategy.videoUrl.length}):</strong>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                          {strategy.videoUrl.map((media, i) => {
                            const src = media.url || media.externalCreativeUrl || "";
                            const isVideo = /\.(mp4|mov)(\?|$)/i.test(src);
                            const type = /\.mov(\?|$)/i.test(src) ? "video/quicktime" : "video/mp4";
                            return (
                              <div
                                key={i}
                                className="border rounded-lg overflow-hidden shadow-sm bg-gray-50"
                              >
                                {isVideo ? (
                                  <video controls className="w-full h-48 object-cover">
                                    <source src={src} type={type} />
                                  </video>
                                ) : (
                                  <img
                                    src={src}
                                    alt={media.creativeOriginalName || "creative"}
                                    className="w-full h-48 object-cover"
                                  />
                                )}
                                <p className="text-xs p-2 text-center truncate bg-gray-100">
                                  {media.creativeOriginalName}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          )}

          {/* Total Budget Footer */}
          <div className="w-full">
            <div
              className="rounded-b-xl mt-6 p-6 text-white text-lg font-semibold flex justify-between items-center shadow-lg"
              style={{
                background:
                  "linear-gradient(135deg, #235CBF 0%, #10213C 100%)",
              }}
            >
              <span className="text-2xl font-semibold">
                💵 Total Campaign Budget
              </span>
              <span className="text-3xl font-bold">
                ${campaignData?.budget || 0}
                <span className="text-base font-medium">/day</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summary;
