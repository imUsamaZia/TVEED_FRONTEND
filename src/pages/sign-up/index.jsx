import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useFormik } from "formik";
import { signupSchemas } from "../../schemas";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { register } from "@/api/auth/auth";
import { LoaderCircle } from "lucide-react";

const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
};

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  let router = useRouter();
  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues: initialValues,
      validationSchema: signupSchemas,
      validateOnBlur: true,

      onSubmit: async () => {
        setIsLoading(true);
        try {
          const payload = {
            email: values.email.toLowerCase().trim(),
            type: "account_info",
            account_info: {
              firstName: values.firstName.trim(),
              lastName: values.lastName.trim(),
              password: values.password.trim(),
            },
          };
          const successCallbackFunction = () => {
            // setError("");
            // setRecaptchaToken(null);
            // onClose();
          };
          const results = await register(payload, successCallbackFunction);
          if (/^4\d{2}$/.test(results?.status)) {
            setError(results?.data?.data?.results?.error || null);
          } else if (/^2\d{2}$/.test(results?.status)) {
            // Cookies.set(
            //   "TeevdData",
            //   JSON.stringify(results?.data?.data?.results?.user)
            // );
            
            router.push("/invitations-sent");
          }
        } catch (error) {
          console.error("Registration error:", error);
          // Handle error if needed
        } finally {
          setIsLoading(false);
        }
      },
    });
  return (
    <div className="flex w-full md:h-screen">
      {/* Left Panel */}
      <div className="w-full lg:max-w-[40%]  bg-white flex flex-col justify-center sm:px-[4rem] px-[1rem] py-[44px] md:mx-0 mx-auto ">
        <Image
          src="/img/logo.png"
          alt="goalfer"
          width={98}
          height={48}
          className="w-[120px] h-[73px] mb-4"
        />{" "}
        <h2 className="text-3xl font-bold mb-4">Create your account now</h2>
        <p className="text-[#64748b] text-base font-semibold mb-6">
          Reach a new audience, uncover valuable insights, deliver impactful
          campaigns.
        </p>
        {/* Social Login Buttons */}
        {/* <SocialMediaButtons />

        <div className="flex items-center mb-4">
          <div className="flex-grow border-t border-[#64748b]"></div>
          <span className="px-4 text-gray-500">or</span>
          <div className="flex-grow border-t border-[#64748b]"></div>
        </div> */}
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-4">
            <div className="w-1/2">
              <label
                htmlFor="firstName"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                First name
              </label>
              <input
                id="firstName"
                type="text"
                name="firstName"
                placeholder="First name"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.firstName}
                className={`w-full border rounded-lg py-2 px-4 focus:outline-none ${
                  errors.firstName && touched.firstName
                    ? "border-red-600"
                    : "border-[#64748b]"
                }`}
              />
              {errors.firstName && touched.firstName && (
                <p className="error_text mt-[2px]">{errors.firstName}</p>
              )}
            </div>
            <div className="w-1/2">
              <label
                htmlFor="lastName"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Last name
              </label>
              <input
                id="lastName"
                type="text"
                name="lastName"
                placeholder="Last name"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.lastName}
                className={`w-full border rounded-lg py-2 px-4 focus:outline-none ${
                  errors.lastName && touched.lastName
                    ? "border-red-600"
                    : "border-[#64748b]"
                }`}
              />
              {errors.lastName && touched.lastName && (
                <p className="error_text mt-[2px]">{errors.lastName}</p>
              )}
            </div>
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email address"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.email}
              className={`w-full border rounded-lg py-2 px-4 focus:outline-none ${
                errors.email && touched.email
                  ? "border-red-600"
                  : "border-[#64748b]"
              }`}
            />
            {errors.email && touched.email && (
              <p className="error_text mt-[2px]">{errors.email}</p>
            )}
          </div>
          <div className="relative">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>
            <div className="relative flex w-full flex-col items-start">
              <div className="relative w-full">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.password}
                  className={`w-full border rounded-lg py-2 px-4 focus:outline-none ${
                    errors.password && touched.password
                      ? "border-red-600"
                      : "border-[#64748b]"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 flex items-center"
                  style={{ top: "50%", transform: "translateY(-50%)" }}
                >
                  <Image
                    src={
                      !showPassword
                        ? "/img/visibility_off.png"
                        : "/img/visibility.png"
                    }
                    width={20}
                    height={20}
                    alt=""
                    className="w-[20px]"
                  />
                </button>
              </div>
              {errors.password && touched.password && (
                <p className="error_text mt-[2px]">{errors.password}</p>
              )}
            </div>

            <p className="mt-1 text-sm font-medium text-gray-600">
              Your password must contain 8 or more characters.
            </p>
          </div>
          <button
            type="submit"
            className={`w-full bg-blue-600 mt-5 text-white py-2 px-4 rounded-lg hover:bg-blue-700 flex justify-center items-center gap-2 ${
              isLoading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {isLoading ? (
              <>
                <LoaderCircle className="w-5 h-5 animate-spin" />
                Loading...
              </>
            ) : (
              "Continue"
            )}
          </button>
        </form>
        <p className="text-sm text-[#64748b] mt-4 font-medium">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600">
            Sign in
          </Link>
        </p>
        <p className="text-xs text-[#64748b] mt-8 font-medium">
          By clicking on Register you agree to our{" "}
          <Link href="#" className="underline text-blue-600">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="#" className="underline text-blue-600">
            Terms of Service
          </Link>
          , applicable to the processing of your personal data.
        </p>
      </div>

      {/* Right Panel */}
      <div className="relative hidden lg:block w-full  max-w-[60%]">
        <Image
          src="/img/man-watching-tv-eating-popcorn.jpg"
          alt="Testimonial background"
          fill
          style={{ objectFit: "cover" }}
          // objectFit="cover"
          className="z-0"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 z-10 flex items-end  justify-center">
          <div className="text-center text-white max-w-md mb-[6rem] flex items-center justify-center flex-col gap-[13px]">
            <h3 className="text-4xl font-bold text-center mb-2">
              Trusted by more than 2,000 businesses
            </h3>
            <div className="flex items-center justify-center gap-[5px]">
              <svg
                width="23"
                height="22"
                viewBox="0 0 23 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.5 0.182861L14.1942 8.47466H22.9127L15.8593 13.5993L18.5534 21.8911L11.5 16.7665L4.44658 21.8911L7.14074 13.5993L0.0873222 8.47466H8.80583L11.5 0.182861Z"
                  fill="#ff492c"
                ></path>
              </svg>
              <svg
                width="23"
                height="22"
                viewBox="0 0 23 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.5 0.182861L14.1942 8.47466H22.9127L15.8593 13.5993L18.5534 21.8911L11.5 16.7665L4.44658 21.8911L7.14074 13.5993L0.0873222 8.47466H8.80583L11.5 0.182861Z"
                  fill="#ff492c"
                ></path>
              </svg>
              <svg
                width="23"
                height="22"
                viewBox="0 0 23 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.5 0.182861L14.1942 8.47466H22.9127L15.8593 13.5993L18.5534 21.8911L11.5 16.7665L4.44658 21.8911L7.14074 13.5993L0.0873222 8.47466H8.80583L11.5 0.182861Z"
                  fill="#ff492c"
                ></path>
              </svg>
              <svg
                width="23"
                height="22"
                viewBox="0 0 23 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.5 0.182861L14.1942 8.47466H22.9127L15.8593 13.5993L18.5534 21.8911L11.5 16.7665L4.44658 21.8911L7.14074 13.5993L0.0873222 8.47466H8.80583L11.5 0.182861Z"
                  fill="#ff492c"
                ></path>
              </svg>
              <svg
                width="23"
                height="22"
                viewBox="0 0 23 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.5 0.182861L14.1942 8.47466H22.9127L15.8593 13.5993L18.5534 21.8911L11.5 16.7665L4.44658 21.8911L7.14074 13.5993L0.0873222 8.47466H8.80583L11.5 0.182861Z"
                  fill="#ff492c"
                ></path>
              </svg>
              <p className="text-base text-[#e5e7eb] font-bold ">
                Rated 4.8 out of 5 on G2
              </p>
            </div>
            <p className="italic text-xl font-bold">
              "Great product and easy to use! Nothing to dislike. Allows you to
              market easily on multiple CTV platforms."
            </p>
            <div className="flex items-center justify-center gap-[15px]">
              <Image
                src="/img/2.avif"
                width={42}
                height={42}
                alt=""
                className="w-[42px] rounded-full"
              />
              <div className="flex items-start flex-col justify-start">
                <p className="font-bold text-white">Blake Baxendell</p>
                <p className="text-white/50"> Owner Wahha Design</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
