"use client";

import { useState, useEffect } from "react";
import TeevdMainHeading from "@/components/CompleteRegistrationComponents/TeevdMainHeading";
import { PopupButton } from "react-calendly";
import MeetingBooked from "./MeetingBooked";
import { successMessagesEnums } from "@/enums/successMessages.enum";
import useCheckCompletedSections from "@/hooks/useCheckCompletedSections";
import { LoaderCircle } from "lucide-react";
import Cookies from "js-cookie";

const OnboardingCall = ({
  onSave,
  onCancel,
  formDataHandler,
  formData,
  hadleSubmitData,
  isLoading,
}) => {
  const { completedSections, setCompletedSections } =
    useCheckCompletedSections();

  const [isMeetingScheduled, setIsMeetingScheduled] = useState(
    formData?.OnboardingCall?.isMeetingScheduled || false
  );

  const [localLoading, setLocalLoading] = useState(false);

  const [userName, setUserName] = useState("Guest");
  const [userEmail, setUserEmail] = useState("guest@example.com");
  const [userPhone, setUserPhone] = useState("");

  /* ------------------ Prefill User Data ------------------ */
  useEffect(() => {
    try {
      const fullName = `${formData?.BasicInformation?.firstName || ""} ${
        formData?.BasicInformation?.lastName || ""
      }`.trim();

      const phone = formData?.BasicInformation?.phoneNumber || "";

      const userData = Cookies.get("TeevdData");
      const parsedData = userData ? JSON.parse(userData) : {};
      const email = parsedData?.email || "guest@example.com";

      setUserName(fullName || "Guest");
      setUserPhone(phone);
      setUserEmail(email);
    } catch (error) {
      console.error("Error parsing user data:", error);
    }
  }, [formData]);

  /* ------------------ Submit Handler ------------------ */
  const handleSubmit = async (e) => {
    e?.preventDefault();
    setLocalLoading(true);

    try {
      await hadleSubmitData(
        onSave,
        {
          onboarding_call: isMeetingScheduled,
          isMeetingScheduled,
        },
        successMessagesEnums.Auth.REGISTER.infoAdded,
        isMeetingScheduled
          ? successMessagesEnums.Auth.REGISTER.companyText
          : successMessagesEnums.Auth.REGISTER.meetingNotScheduled
      );

      setCompletedSections([...completedSections, "OnboardingCall"]);
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setLocalLoading(false);
    }
  };

  /* ------------------ Calendly Success Listener ------------------ */
  useEffect(() => {
    const handleCalendlyEvent = (e) => {
      if (e.data?.event === "calendly.event_scheduled") {
        setIsMeetingScheduled(true);
        formDataHandler("OnboardingCall", {
          onboarding_call: true,
          isMeetingScheduled: true,
        });
      }
    };

    window.addEventListener("message", handleCalendlyEvent);
    return () => window.removeEventListener("message", handleCalendlyEvent);
  }, [formDataHandler]);

  /* ------------------ UI ------------------ */
  return (
    <div className="sm:p-6 p-2 bg-gray-50 min-h-screen pb-20">
      <div className="max-w-[980px] w-full mx-auto flex flex-col items-center mt-6">
        <TeevdMainHeading
          onCancel={onCancel}
          headeing="You are eligible for a free consultation with one of our TV experts"
          text="Learn all about our platform and maximize your campaign performance."
        />

        <div className="w-full flex justify-center">
          <div className="w-full max-w-[500px] bg-white rounded-[10px] shadow-sm p-8 text-center">
            {!isMeetingScheduled ? (
              <>
                <p className="text-sm text-gray-600 mb-6">
                  Click below to schedule your free onboarding call.
                </p>

                <PopupButton
                  url="https://calendly.com/prodatamedia"
                  rootElement={document.body}
                  text="Schedule Free Consultation"
                  className="calendly-popup-btn"
                  prefill={{
                    name: userName,
                    email: userEmail,
                    customAnswers: {
                      a1: userPhone.replace(/\D/g, "").startsWith("1")
                        ? `+${userPhone.replace(/\D/g, "")}`
                        : `+1${userPhone.replace(/\D/g, "")}`,
                    },
                  }}
                  styles={{
                    backgroundColor: "#054CCE",
                    color: "#ffffff",
                    padding: "12px 22px",
                    borderRadius: "10px",
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                />

               
              </>
            ) : (
              <MeetingBooked
                onContinue={handleSubmit}
                loading={localLoading || isLoading}
              />
            )}
          </div>
        </div>
      </div>

      {/* -------- Sticky Footer -------- */}
      <div className="fixed bottom-0 left-0 right-0 bg-white py-[10px] shadow-md border-t border-gray-200">
        <div className="max-w-[980px] w-full mx-auto flex justify-end px-4">
          <button
            onClick={handleSubmit}
            disabled={localLoading || isLoading}
            className={`bg-[#054CCE] px-4 py-2 outline-none text-sm font-medium text-white rounded-[10px] min-w-[81px] h-[42px] flex items-center justify-center gap-2 ${
              localLoading || isLoading
                ? "opacity-70 cursor-not-allowed"
                : ""
            }`}
          >
            {localLoading || isLoading ? (
              <>
                <LoaderCircle className="w-4 h-4 animate-spin" />
                Processing...
              </>
            ) : isMeetingScheduled ? (
              "Continue"
            ) : (
              "Skip"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingCall;
