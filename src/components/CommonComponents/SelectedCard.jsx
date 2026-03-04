import React, { useEffect, useRef } from "react";
import Image from "next/image";

const SelectedCard = ({
  cards,
  selectedCard,
  onSelectCard,
  maxW = "sm:max-w-[448px]",
  budget,
  values,
  showBidInputs = false,
  handleChange,
  bidValues = {},
  onBidChange = () => {},
  errors = {},
  touched = {},
}) => {
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (errors && touched && errors.Bidding && touched.Bidding) {
      wrapperRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [errors?.Bidding, touched?.Bidding]);

  return (
    <div className="w-full" ref={wrapperRef}>
      <div className="flex gap-4 w-full flex-wrap mt-[14px]">
        {cards.map((card) => (
          <React.Fragment key={card.title}>
            <div
              name="youAre"
              className={`flex flex-col relative gap-[14px] ${maxW} w-full sm:px-[25px] px-[12px] sm:py-[35px] py-[15px] border-[2px] rounded-lg cursor-pointer transition-all duration-300 hover:shadow-md ${
                selectedCard === card.title
                  ? "border-blue-500 bg-[#F6F7FE]"
                  : errors.Bidding && touched.Bidding
                  ? "border-[#eef3f9f0] bg-white"
                  : "border-[#eef3f9f0] bg-white"
              }`}
              onClick={() => onSelectCard(card.title)}
            >
              <div className="flex gap-[14px] items-center">
                <div className="flex-shrink-0">
                  <Image
                    src={card.src}
                    alt="Icon"
                    width={40}
                    height={40}
                    className="sm:size-[70px] size-[50px]"
                  />
                </div>
                <div className="flex flex-col">
                  <h3
                    className={`sm:text-[14px] text-[12px] font-semibold ${
                      selectedCard === card.title
                        ? "text-subheadingColor"
                        : "text-[#667085]"
                    }`}
                  >
                    {card.title}
                  </h3>
                  <p className="sm:text-[14px] text-[12px] font-normal text-[#667085]">
                    {card.description}
                  </p>
                </div>
              </div>

              {/* Check Icon */}
              <div
                className={`flex items-center justify-center sm:size-[22px] size-[16px] rounded-full border border-solid transition-all duration-300 absolute top-[10px] right-[10px] ${
                  selectedCard === card.title
                    ? "border-blue-500 bg-blue-500"
                    : "border-gray-300 bg-white"
                }`}
              >
                {selectedCard === card.title && (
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

            {/* Extra Inputs shown below the card if 'Manual' is selected */}
            {showBidInputs &&
              card.title === "Manual" &&
              selectedCard === "Manual" && (
                <div className="flex flex-row gap-3 w-full my-2">
                  <div className={`${maxW} w-full`}>
                    <label className="text-sm font-medium text-gray-700">
                      Bid Floor
                    </label>
                    <input
                      type="number"
                        id="bidFloor"
                        min={1}
                        step="0.01"
                        name="bidFloor"
                        value={
                          bidValues.BidFloor !== undefined && bidValues.BidFloor !== null
                            ? bidValues.BidFloor
                            : ""
                        }
                          onChange={(e) =>
                            onBidChange(
                              "BidFloor",
                              e.target.value === "" ? "" : parseFloat(e.target.value)
                            )
                          }
                        className="mt-1 w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    {errors.BidFloor && touched.BidFloor && (
                      <p className="text-red-600 text-sm mt-1">
                        {errors.BidFloor}
                      </p>
                    )}
                  </div>
                  <div className={`${maxW} w-full`}>
                    <label className="text-sm font-medium text-gray-700">
                      Bid Ceiling
                    </label>
                    <input
                      type="number"
                        id="bidCeiling"
                        min={1}
                        step="0.01"
                        name="bidCeiling"
                        value={
                          bidValues.BidCeiling !== undefined &&
                          bidValues.BidCeiling !== null
                            ? bidValues.BidCeiling
                            : ""
                        }
                          onChange={(e) =>
                            onBidChange(
                              "BidCeiling",
                              e.target.value === "" ? "" : parseFloat(e.target.value)
                            )
                          }
                        className="mt-1 w-full px-3 py-2 ml-[3px] border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    {errors.BidCeiling && touched.BidCeiling && (
                      <p className="text-red-600 text-sm mt-1">
                        {errors.BidCeiling}
                      </p>
                    )}
                  </div>
                </div>
              )}
          </React.Fragment>
        ))}
      </div>
      {errors.Bidding && touched.Bidding && (
        <p className="text-red-600 text-sm mt-2">
          Please select a bidding option.
        </p>
      )}
    </div>
  );
};

export default SelectedCard;
