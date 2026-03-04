import "@/styles/globals.css";
import { useState, useEffect } from "react";
import LoadingBar from "react-top-loading-bar";
import { useRouter } from "next/router";
import Cookies from "js-cookie";
import Header from "@/components/Layout/Header";
import { ToastContainer } from "react-toastify";
import { Providers } from "@/store/Providers";
import { CreativeProvider } from '@/contexts/CreativeContext'; // ✅ Your provider

export default function App({ Component, pageProps }) {
  const [progress, setProgress] = useState(0);
  const router = useRouter();

  useEffect(() => {
    let interval;

    const handleRouteChangeStart = () => {
      setProgress(30);
      interval = setInterval(() => {
        setProgress(prev => (prev < 90 ? prev + 10 : prev));
      }, 200);
    };

    const handleRouteChangeComplete = () => {
      setProgress(100);
      clearInterval(interval);
    };

    router.events.on("routeChangeStart", handleRouteChangeStart);
    router.events.on("routeChangeComplete", handleRouteChangeComplete);
    router.events.on("routeChangeError", handleRouteChangeComplete);

    return () => {
      router.events.off("routeChangeStart", handleRouteChangeStart);
      router.events.off("routeChangeComplete", handleRouteChangeComplete);
      router.events.off("routeChangeError", handleRouteChangeComplete);
      clearInterval(interval);
    };
  }, [router.events]);

  const storeUserLoggedInInformation = Cookies.get("TeevdData");
  const hideHeader = router.pathname === "/invitations-sent" || router.pathname === "/verify" || router.pathname === "/pricing";

  return (
    <Providers>
      <CreativeProvider> {/* ✅ Wrap everything here */}
        <ToastContainer position="top-right" autoClose={3000} />
        <LoadingBar
          color="#008000"
          progress={progress}
          waitingTime={1000}
          onLoaderFinished={() => setProgress(0)}
        />
        {storeUserLoggedInInformation && !hideHeader && <Header />}
        <Component {...pageProps} />
      </CreativeProvider>
    </Providers>
  );
}
