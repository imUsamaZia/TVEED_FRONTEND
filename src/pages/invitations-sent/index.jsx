import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Cookies from "js-cookie";
import { verifyEmail, verifyToken } from "@/api/auth/auth";
import { useRouter } from "next/router";
import { localStorageGateway } from "@/gateways/localStoragegateway";
import { localStorageEnums } from "@/enums/localstorage.enums";
import { LoaderCircle } from "lucide-react";

const EmailVerification = () => {
  const [loading, setLoading] = useState(false);

  let email = "";
  const teeData = Cookies.get("TeevdData");
  if (teeData) {
    try {
      const parsed = JSON.parse(teeData);
      email = parsed?.email || "";
    } catch (e) {
      console.error("Failed to parse TeevidData cookie", e);
    }
  }

  const resendVerification = async (e) => {
    e.preventDefault();
    if (!email) {
      console.error("Email not available to resend verification.");
      return;
    }

    setLoading(true);
    try {
      const payload = { email };
      const results = await verifyEmail(payload);
      console.log("verifyEmail results:", results);
      if (/^2\d{2}$/.test(results?.status)) {
        console.log("Verification email sent (gateway popup will display).");
      } else {
        console.error(
          results?.data?.data?.results?.error ||
            "Failed to resend verification email."
        );
      }
    } catch (err) {
      console.error("Error calling verifyEmail:", err);
    } finally {
      setLoading(false);
    }
  };

  const router = useRouter();

  useEffect(() => {
    const verifyTokenAndCreateSession = async () => {
      if (!router.isReady) return;

      const rawEmail = router.query.email;
      const rawToken = router.query.token;
      const emailFromQuery = Array.isArray(rawEmail) ? rawEmail[0] : rawEmail;
      const tokenFromQuery = Array.isArray(rawToken) ? rawToken[0] : rawToken;

      if (!tokenFromQuery || !emailFromQuery) return;

      try {
        const results = await verifyToken({
          email: emailFromQuery,
          token: tokenFromQuery,
          is_active: true,
        });

        if (/^2\d{2}$/.test(results?.status)) {
          await localStorageGateway(
            "token",
            localStorageEnums.SET,
            results?.data?.data?.results?.token
          );
          const token = await localStorageGateway("token", localStorageEnums.GET);

          if (token) {
            Cookies.set("token", token);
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
      } catch (e) {
        console.error("Error verifying token on invitations-sent page:", e);
      }
    };

    verifyTokenAndCreateSession();
  }, [router.isReady, router.query]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white shadow-xl rounded-3xl p-8 max-w-md w-full text-center"
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 3 }}
          className="text-6xl mb-6 text-green-500"
        >
          ✉️
        </motion.div>

        <h1 className="text-2xl font-bold text-gray-800 mb-3">
          Verify Your Email Address
        </h1>

        <p className="text-gray-600 mb-6 leading-relaxed">
          We've sent a verification link to your email address. Please check
          your inbox and click the link to complete your registration.
        </p>
        <div className="flex flex-col items-center gap-4  ">
          <button
            onClick={resendVerification}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 text-bgBlue bg-transparent font-semibold underline"
          >
            Resend Verification Email
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default EmailVerification;
