import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Cookies from "js-cookie";
import { useFormik } from "formik";
import { loginSchemas } from "../../schemas";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { login } from "@/api/auth/auth";
import { localStorageGateway } from "@/gateways/localStoragegateway";
import { localStorageEnums } from "@/enums/localstorage.enums";
import { LoaderCircle } from "lucide-react";
const initialValues = {
  email: "",
  password: "",
};

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  let router = useRouter();
  const [localLoading, setLocalLoading] = useState(false);

  const { isLoading, isError, userData } = useSelector(
    (state) => state.authApi
  );

  const dispatch = useDispatch();

  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldTouched,
    resetForm,
  } = useFormik({
    initialValues: initialValues,
    validationSchema: loginSchemas,
    validateOnBlur: false,
   onSubmit: async (value, action) => {
  setLocalLoading(true);

  try {
    const userEmail = value.email.toLowerCase().trim();
    const userPassword = value.password.trim();

    const payload = {
      email: userEmail,
      password: userPassword,
    };

    const results = await login(payload, null, null, (errorResponse) => {
      const errMsg = errorResponse?.data?.data?.results?.error;
      if (errMsg && /not verified/i.test(errMsg)) {
        router.push("/invitations-sent");
      }
    });

    // ❌ Login failed
    if (!results || !/^2\d{2}$/.test(results.status)) {
      // toast.error(
      //   results?.data?.data?.results?.error || "Login failed. Please try again."
      // );
      return;
    }

    // ✅ Login success
    const { user, token } = results.data.data.results;

    // Save token in localStorage
    await localStorageGateway(
      "token",
      localStorageEnums.SET,
      token
    );

    // Save token in cookies
    Cookies.set("token", token);
    Cookies.set(
      "TeevdData",
      JSON.stringify({ ...user, email: userEmail })
    );

    // Reset form & success message
    action.resetForm();
    toast.success("Login Successful!");

    // ✅ CONDITIONAL REDIRECT
    if (user?.is_completely_created) {
      router.push("/dashboard");
    } else {
      router.push("/complete-registration");
    }

  } catch (error) {
    console.error("Login Error:", error);
    // toast.error("Login failed. Please try again.");
  } finally {
    setLocalLoading(false);
  }
},

  });

  return (
    <div className="flex w-full md:h-screen">
      {/* Left Panel */}
      <div className="w-full lg:max-w-[40%]  bg-white flex flex-col justify-center md:px-[4rem] px-[1rem] py-[44px] md:mx-0 mx-auto ">
        <Image
          src="/img/logo.png"
          alt="goalfer"
          width={98}
          height={48}
          className="w-[120px] h-[73px] mb-4"
        />

        <h2 className="text-3xl font-bold mb-4">Welcome back</h2>
        <p className="text-[#64748b] text-base font-semibold mb-6">
          Log in to Teevd to continue.
        </p>


        <form onSubmit={handleSubmit} className="space-y-4">
          {isError && <p className="error_text text-center">{isError}</p>}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email address
            </label>
            <input
              // id="email"
              type="email"
              placeholder="Enter your email address"
              name="email"
              onChange={handleChange}
              value={values.email}
              onBlur={handleBlur}
              className={`w-full border focus:outline-none focus:border-blue-500 focus:border-2 border-[#64748b] rounded-lg py-2 px-4 ${
                errors.email && touched.email ? "border-red-600" : ""
              }`}
            />
            {errors.email && touched.email ? (
              <p className="error_text">{errors.email} </p>
            ) : null}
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
                  placeholder="Enter your password"
                  onChange={handleChange}
                  value={values.password}
                  onBlur={handleBlur}
                  className={`w-full border focus:outline-none focus:border-blue-500 focus:border-2 border-[#64748b] rounded-lg py-2 px-4 ${
                    errors.password && touched.password ? "border-red-600" : ""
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
              {errors.password && touched.password ? (
                <p className="error_text">{errors.password} </p>
              ) : null}
            </div>
          </div>
          {/* <Link href="/signup-steps"
                    > */}
          <button
            type="submit"
            className={`w-full mt-4 flex justify-center items-center gap-2 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 ${
              localLoading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {localLoading ? (
              <>
                <LoaderCircle className="w-5 h-5 animate-spin" />
                Loading...
              </>
            ) : (
              "Continue"
            )}
          </button>

          {/* </Link> */}
        </form>

        <p className="text-sm text-[#64748b] mt-4 font-medium">
          Already have an account?{" "}
          <Link href="/sign-up" className="text-blue-600">
            Sign up
          </Link>
        </p>
      </div>

      {/* Right Panel */}
      <div className="relative hidden lg:block w-full  max-w-[60%]">
        <Image
          src="/img/man-watching-tv-eating-popcorn.jpg"
          alt="Testimonial background"
          fill
          style={{ objectFit: "cover" }}
          className="z-0"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 z-10 flex items-end  justify-center"></div>
      </div>
    </div>
  );
};

export default Login;
