import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { register } from "@/api/auth/auth";
import Cookies from "js-cookie";
import { successMessagesEnums } from "@/enums/successMessages.enum";
import StripePaymentModal from "@/components/StripePaymentModal/StripePaymentModal";
import { toast } from "react-toastify";

const index = () => {
  const [selectedCard, setSelectedCard] = useState(null);
  const [showStripeModal, setShowStripeModal] = useState(false);
  const [userId, setUserId] = useState(null);

  const handleCardClick = (amount) => {
    setSelectedCard(amount);
  };

  const cards = [
    {
      id: 1,
      amount: "$250",
      description: "in media buy credit",
      offer: " Starter",
      details:
        "$250 in ads credit after $350 spend in 60 days.",
    },
    {
      id: 2,
      amount: "$500",
      description: "in media buy credit",
      offer: "Expanding",
      details:
        "$500 in ads credit after $500 spend in 60 days",
    },
    {
      id: 3,
      amount: "$1000",
      description: "in media buy credit",
      offer: "Premium",
      details:
        "$1000 in ads credit after $1000 spend in 60 days",
    },
  ];

  let router = useRouter();

  const maybeLater = () => {
    Cookies.remove("TeevdData");
    router.push("/login");
  };

  const handleOfferSelection = async () => {
    if (!selectedCard) {
      return;
    }

    // Open the Stripe modal instead of directly registering
    setShowStripeModal(true);
  };

  const handleStripeSuccess = async () => {
    // After successful Stripe payment, proceed with the original flow
    if (!selectedCard) {
      return;
    }

    const userData = JSON.parse(Cookies.get("TeevdData"));

    const payload = {
      email: userData.email,
      type: "welcome_offer",
      welcome_offer: selectedCard,
    };

    const successCallbackFunction = () => {
      router.push("/");
    };

    const results = await register(
      payload,
      successCallbackFunction,
      "",
      successMessagesEnums.Auth.REGISTER.offerTitle,
      successMessagesEnums.Auth.REGISTER.offerText
    );
    if (/^4\d{2}$/.test(results?.status)) {
      toast.error(results?.data?.data?.results?.error || null);
    }

    setShowStripeModal(false);
  };

  return (
    <div className=" w-full flex items-center justify-center">
      <div className=" w-full flex items-center justify-center flex-col">
        <hr className="w-full bg-borderColor " />
        <section className="flex items-center justify-center w-full ">
          <div className="flex items-center justify-center w-full flex-col max-w-[70rem] mx-auto">
            <h2 className="sm:text-[34px] text-[24px] px-[15px] font-semibold text-[#10213C] text-center md:py-[65px] py-[35px] w-full md:max-w-[50rem]">
              Pick a welcome offer for a spend matching bonus on your first campaign. It's on us!
            </h2>
            <div className="flex items-center justify-center flex-wrap gap-6 px-[14px] mt-6 w-full ">
              {cards.map((card) => (
                <div
                  key={card.amount}
                  className={`commonBorder md:max-w-[330px] w-full rounded-lg p-6 cursor-pointer flex flex-col justify-between transition-all duration-300
            ${
              selectedCard === card.amount
                ? "border-blue-500 bg-blue-50"
                : "border-gray-300 bg-white"
            }
          `}
                  onClick={() => handleCardClick(card.amount)}
                >
                  <div className="flex items-center justify-between w-full">
                    <h3
                      className={`text-[34px] font-extrabold transition-all duration-300
                ${
                  selectedCard === card.amount
                    ? "text-blue-500"
                    : "text-[#10213C]"
                }
              `}
                    >
                      {card.amount}
                    </h3>
                    <div
                      className={`flex items-center justify-center w-[24px] h-[24px] rounded-full border border-solid mb-[25px] transition-all duration-300
                ${
                  selectedCard === card.amount
                    ? "border-blue-500 bg-blue-500"
                    : "border-[#D0D5DD] bg-white"
                }
              `}
                    >
                      <Image
                        src="/img/check.png"
                        alt="check"
                        width={18}
                        height={18}
                        className=""
                      />
                    </div>
                  </div>
                  <p className="text-lg text-[#10213C]">{card.description}</p>
                  <div
                    className={`commonBorder w-fit rounded-[15px] px-[9px] py-[1px] flex items-center justify-center mt-[17px] transition-all duration-300
              ${
                selectedCard === card.amount
                  ? "border-blue-500 text-blue-500"
                  : "border-[#344054] text-[#10213C]"
              }
            `}
                  >
                    <p className="text-[14px] font-semibold">{card.offer}</p>
                  </div>
                  <p className="text-sm text-[#667085] mt-[9px]">
                    {card.details}
                  </p>
                </div>
              ))}
            </div>
            <hr className=" bg-borderColor md:mt-[8rem] mt-[3rem] mx-auto w-full max-w-[65rem]" />
            <div className="flex items-end justify-end w-full gap-[15px] py-[20px] max-w-[65rem]  px-[14px] md:px-[0]">
              <button
                disabled={!selectedCard}
                onClick={handleOfferSelection}
                className={`bg-[#054CCE] px-[13px] py-[8px] outline-none font-sm font-medium text-white  rounded-[10px] ${
                  !selectedCard ? "opacity-50" : ""
                }`}
              >
                Claim Offer
              </button>
              <button
                onClick={maybeLater}
                className="px-[13px] py-[8px] outline-none font-sm font-medium  bg-white text-[#10213C] border border-[#D0D5DD] rounded-[10px]"
              >
                Maybe later
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Stripe Payment Modal */}
      <StripePaymentModal
        isOpen={showStripeModal}
        onClose={() => setShowStripeModal(false)}
        user_id={userId}
        onSuccess={handleStripeSuccess}
      />
    </div>
  );
};

export default index;