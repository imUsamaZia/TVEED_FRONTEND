import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getUserDetails } from "@/api/auth/auth";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { localStorageGateway } from "@/gateways/localStoragegateway";
import { localStorageEnums } from "@/enums/localstorage.enums";

const SignUp = () => {
  let router = useRouter();

  const token = Cookies.get("token");

  const identifiers = {
    basic_info: "BasicInformation",
    company_info: "CompanyInformation",
    onboarding_call: "OnboardingCall",
    business_detail: "BusinesDetail",
    store_locations: "StoreLocations",
    creative: "Creative",
    compaignGoal: "CampaignGoal",
  };

  const localstorageCompletedSections =
    JSON.parse(
      localStorageGateway("completedSections", localStorageEnums.GET)
    ) || [];

  const checkIfIncludes = (key) => {
    if (localstorageCompletedSections.includes(key)) return true;
    else false;
  };

  const updateLocalStorage = async (sections) => {
    localStorageGateway(
      "completedSections",
      localStorageEnums.SET,
      JSON.stringify(sections)
    );
  };

  const fetchUserDetails = async () => {
    const response = await getUserDetails(token);
    const localReference = [];

    if (/^4\d{2}$/.test(response?.status)) {
      toast.error(response?.data?.data?.results?.error);
    } else if (/^2\d{2}$/.test(response?.status)) {
      if (!response?.data?.data?.results?.user?.is_completely_created) {
        Object.keys(identifiers).forEach(async (item) => {
          if (
            response?.data?.data?.results?.user[item] &&
            typeof response?.data?.data?.results?.user[item] === "object" &&
            Object.keys(response?.data?.data?.results?.user[item]).length
          ) {
            if (!checkIfIncludes()) {
              localReference.push(identifiers[item]);
            }
            // await updateLocalStorage(identifiers[item]);
          } else if (
            response?.data?.data?.results?.user[item] &&
            typeof response?.data?.data?.results?.user[item] === "string"
          ) {
            if (!checkIfIncludes()) {
              localReference.push(identifiers[item]);
            }
            // await updateLocalStorage(identifiers[item]);
          } else if (
            item == "onboarding_call" &&
            response?.data?.data?.results?.user[item] !== null
          ) {
            if (!checkIfIncludes()) {
              localReference.push(identifiers[item]);
            }
          } 
        });

        updateLocalStorage(localReference);
        router.push("/complete-registration");
      } else {
        router.push("/dashboard");
      }
    }
  };

  useEffect(() => {
    fetchUserDetails();
  }, []);

  return (
    <div className="flex  justify-center items-center flex-col w-full md:h-screen">
      <Image
        src="/img/logo.png"
        alt="goalfer"
        width={98}
        height={48}
        className="w-[120px] h-[73px] mb-4"
      />
      <h1 className="text-[30px] font-bold"> HOME PAGE</h1>
    </div>
  );
};

export default SignUp;
