import { backendApiEnums } from "@/enums/backendApi.enums";
import { successMessagesEnums } from "@/enums/successMessages.enum";
import { apigateway } from "@/gateways/apigateway";

export const getUserDetails = async (token) => {
  return apigateway({
    token: token,
    endpoint: backendApiEnums.ENDPOINTS.AUTH.USER_DETAILS,
    method: backendApiEnums.METHODS.GET,
    isDisplayResponsePopUp: false,
  });
};

export const login = async (
  payload,
  successCallbackFunction,
  SignInModalState = null,
  errorCallback = null
) => {
  return apigateway({
    endpoint: backendApiEnums.ENDPOINTS.AUTH.LOGIN,
    method: backendApiEnums.METHODS.POST,
    payload: payload,
    isDisplayResponsePopUp: true,
    successCallback: successCallbackFunction,
    successMessage:
      SignInModalState == "SignUp"
        ? successMessagesEnums.Auth.REGISTER.title
        : successMessagesEnums.Auth.LOGIN,
    directAction: true,
    errorCallback: errorCallback,
  });
};

export const register = async (
  payload,
  successCallbackFunction,
  contentType = "application/json",
  messageTitle = "",
  messageText = "",
  onUploadProgress
) => {
  return apigateway({
    endpoint: backendApiEnums.ENDPOINTS.AUTH.REGISTER,
    method: backendApiEnums.METHODS.POST,
    payload: payload,
    successCallback: successCallbackFunction,
    isDisplayResponsePopUp: true,
    successMessage: messageTitle || successMessagesEnums.Auth.REGISTER.title,
    successPlainText: messageText || successMessagesEnums.Auth.REGISTER.text,
    contentType: contentType,
    onUploadProgress,
  });
};

export const verifyToken = async (payload, errorCallback = null) => {
  return apigateway({
    endpoint: backendApiEnums.ENDPOINTS.AUTH.VERIFY_TOKEN,
    method: backendApiEnums.METHODS.PUT,
    payload: payload,
    isDisplayResponsePopUp: true,
    successMessage: "Email verified successfully.",
    errorCallback,
  });
};


export const verifyEmail = async (payload, showPopup = true) => {
  return apigateway({
    endpoint: backendApiEnums.ENDPOINTS.AUTH.VERIFY_EMAIL,
    method: backendApiEnums.METHODS.POST,
    payload,
    isDisplayResponsePopUp: showPopup,
    successMessage: "Verification email sent successfully.",
  });
};
