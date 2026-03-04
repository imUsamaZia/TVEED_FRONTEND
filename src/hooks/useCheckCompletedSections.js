import { getUserDetails } from "@/api/auth/auth";
import { localStorageEnums } from "@/enums/localstorage.enums";
import { localStorageGateway } from "@/gateways/localStoragegateway";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const useCheckCompletedSections = () => {
  const [completedSections, setCompletedSections] = useState([]);
  const [user, setUser] = useState({});
  const [loadingCompletedSections, setLoadingCompletedSections] =
    useState(false);

  const token = typeof window !== "undefined" ? Cookies.get("token") : null;

  // ✅ Correct & consistent identifiers
  const identifiers = {
    basic_info: "BasicInformation",
    company_info: "CompanyInformation",
    onboarding_call: "OnboardingCall",
    business_detail: "BusinessDetail", // ✅ FIXED TYPO
    store_locations: "StoreLocations",
    creative: "Creative",
    compaignGoal: "CampaignGoal",
  };

  // ✅ Safe localStorage read
  const getLocalStorageData = () => {
    if (typeof window === "undefined") return [];
    try {
      return (
        JSON.parse(
          localStorageGateway("completedSections", localStorageEnums.GET)
        ) || []
      );
    } catch {
      return [];
    }
  };

  const localstorageCompletedSections = getLocalStorageData();

  const fetchUserDetails = async () => {
    if (!token) return [];

    try {
      const response = await getUserDetails(token);

      if (/^4\d{2}$/.test(response?.status)) {
        toast.error(response?.data?.data?.results?.error);
        return [];
      }

      if (/^2\d{2}$/.test(response?.status)) {
        const userData = response?.data?.data?.results?.user;
        setUser(userData);

        // ✅ If profile is fully completed
        if (userData?.is_completely_created) {
          const allCompleted = Object.values(identifiers);

          setCompletedSections(allCompleted);
          localStorageGateway(
            "completedSections",
            localStorageEnums.SET,
            JSON.stringify(allCompleted)
          );

          return allCompleted;
        }

        // ✅ MERGE localStorage + API completed steps
        const mergedCompletedSections = new Set(
          localstorageCompletedSections
        );

        Object.keys(identifiers).forEach((key) => {
          const apiData = userData[key];

          if (
            (apiData &&
              typeof apiData === "object" &&
              Object.keys(apiData).length > 0) ||
            (typeof apiData === "string" && apiData) ||
            (key === "onboarding_call" && apiData !== null)
          ) {
            mergedCompletedSections.add(identifiers[key]);
          }
        });

        const finalCompletedSections = Array.from(
          mergedCompletedSections
        );

        setCompletedSections(finalCompletedSections);
        localStorageGateway(
          "completedSections",
          localStorageEnums.SET,
          JSON.stringify(finalCompletedSections)
        );

        return finalCompletedSections;
      }
    } catch (error) {
      toast.error("Failed to fetch user details");
      return [];
    } finally {
      setLoadingCompletedSections(false);
    }
  };

  // ✅ Initial load
  useEffect(() => {
    const fetchData = async () => {
      setLoadingCompletedSections(true);

      const completed = await fetchUserDetails();

      // ✅ fallback if API empty but localStorage exists
      if (completed.length === 0 && localstorageCompletedSections.length > 0) {
        setCompletedSections(localstorageCompletedSections);
      }
    };

    fetchData();
  }, []);

  return {
    user,
    completedSections,
    setCompletedSections,
    loadingCompletedSections,
  };
};

export default useCheckCompletedSections;
