import { swalPopupEnums } from "@/enums/app.enums";
import { logMessage } from "@/utils/logMessage";
import { logoutFunction } from "@/utils/logoutFunction";
import axios from "axios";
import Swal, { SweetAlertIcon } from "sweetalert2";

export const apigateway = async ({
  endpoint,
  method,
  token = null,
  payload = null,
  isDisplayResponsePopUp = false,
  successMessage = null,
  successCallback = null,
  successPlainText = null,
  contentType = null,
  errorCallback = null,
  directAction = false,
  onUploadProgress = null,
}) => {
  const config = {
    method: method,
    url: `${process.env.NEXT_PUBLIC_API_BASE_URL}${endpoint}`,
    headers: {
      "Content-Type": contentType ? contentType : "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    ...(payload && { data: payload }),
    ...(onUploadProgress && { onUploadProgress }),
  };

  try {
    const response = await axios(config);

    if (!directAction) {
      const businessError = response?.data?.data?.results?.status === "error";

      const businessErrorMessage =
        response?.data?.data?.results?.data?.results?.error;

      if (isDisplayResponsePopUp) {
        await Swal.fire({
          icon: (businessError
            ? swalPopupEnums.icon.ERROR
            : swalPopupEnums.icon.SUCCESS) as SweetAlertIcon,
          title: businessError
            ? businessErrorMessage
            : successMessage || "Action performed successfully.",
          text: businessError ? undefined : successPlainText,
          confirmButtonColor: "#5b6199",
        }).then((result) => {
          if (result.isConfirmed || result.isDismissed) {
            if (!businessError && successCallback) {
              successCallback();
            }
          }
        });
      }
    } else {
      if (successCallback && typeof successCallback === "function") {
        successCallback();
      }
    }

    return response;
  } catch (error) {
    logMessage(error);

    if (
      error.response?.data?.data?.results?.error === "UnauthorizedException"
    ) {
      await logoutFunction("/login");
      return;
    }

    const errorMessage = error?.response?.data?.data?.results?.error;

    const isExpiredLink =
      typeof errorMessage === "string" && /expired/i.test(errorMessage);

    isDisplayResponsePopUp &&
      (await Swal.fire({
        icon: swalPopupEnums.icon.ERROR as SweetAlertIcon,
        title:
          errorMessage ||
          `An unexpected error occurred. Please try again later.`,
        confirmButtonText: isExpiredLink ? "Resend Email" : "OK",
        confirmButtonColor: "#5b6199",
      }).then(async (result) => {
        if (result.isConfirmed || result.isDismissed) {
          if (errorCallback && typeof errorCallback === "function") {
            try {
              await errorCallback(error.response);
            } catch (e) {
              logMessage(
                `errorCallback invocation failed: ${
                  e instanceof Error ? e.message : String(e)
                }`
              );
            }
          }
        }
      }));

    return error.response;
  }
};
