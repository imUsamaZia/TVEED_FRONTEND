import { verifyToken, verifyEmail } from "@/api/auth/auth";
import { localStorageEnums } from "@/enums/localstorage.enums";
import { localStorageGateway } from "@/gateways/localStoragegateway";
import Cookies from "js-cookie";
import { useRouter } from "next/router";
import { useEffect } from "react";

const Index = () => {
  const router = useRouter();

  useEffect(() => {
    const verifyTokenAndCreateSession = async () => {
      if (router.isReady) {
        const rawEmail = router.query.email;
        const rawToken = router.query.token;
        const email = Array.isArray(rawEmail) ? rawEmail[0] : rawEmail;
        const token = Array.isArray(rawToken) ? rawToken[0] : rawToken;

        const results = await verifyToken(
          { email, token, is_active: true },

          async () => {
            try {
              router.push("/invitations-sent");
              if (email) {
                await verifyEmail({ email });
              }
            } catch (e) {
              console.error("Failed to auto-resend verification:", e);
            }
          }
        );

        // 🔴 HANDLE ALREADY VERIFIED CASE (NEW – MINIMAL)
        const alreadyVerifiedError =
          results?.data?.data?.results?.data?.results?.error ===
          "Your account is already verified.";

        if (alreadyVerifiedError) {
          const isCompletelyCreated =
            results?.data?.data?.results?.data?.results?.is_completely_created;

          if (isCompletelyCreated === false) {
            router.replace("/complete-registration");
          } else {
            router.replace("/dashboard");
          }
          return;
        }

        // 🔵 EXISTING EXPIRED LOGIC (UNCHANGED)
        if (/^4\d{2}$/.test(results?.status)) {
          const errorMessage =
            results?.data?.data?.results?.error || results?.data?.message || "";

          if (errorMessage && /expired/i.test(errorMessage)) {
            router.push("/invitations-sent");
          }
        }

        // 🟢 EXISTING SUCCESS LOGIC (UNCHANGED)
        else if (/^2\d{2}$/.test(results?.status)) {
          await localStorageGateway(
            "token",
            localStorageEnums.SET,
            results?.data?.data?.results?.token
          );

          const token = await localStorageGateway(
            "token",
            localStorageEnums.GET
          );

          if (token) {
            await Cookies.set("token", token);

            Cookies.set(
              "TeevdData",
              JSON.stringify({
                ...results.data.data.results.user,
                email: results.data.data.results.user.email,
              })
            );

            router.push("/pricing");
          }
        }
      }
    };

    verifyTokenAndCreateSession();
  }, [router.isReady, router.query]);

  return (
    <>
      <div className="min-h-[100vh] min-w-full flex justify-center items-center">
        <div>Verifying please wait...</div>
      </div>
    </>
  );
};

export default Index;
