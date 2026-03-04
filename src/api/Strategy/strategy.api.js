import { backendApiEnums } from "@/enums/backendApi.enums";
import { successMessagesEnums } from "@/enums/successMessages.enum";
import { apigateway } from "@/gateways/apigateway";

export const createStrategy = async (
  token,
  payload,
  successCallbackFunction
) => {
  return apigateway({
    token: token,
    endpoint: backendApiEnums.ENDPOINTS.STRATEGY.CREATE_STRATEGY,
    method: backendApiEnums.METHODS.POST,
    payload: payload,
    successCallback: successCallbackFunction,
    isDisplayResponsePopUp: true,
    successMessage: successMessagesEnums.STRATEGY.CREATE_STRATEGY,
  });
};

export const updateStrategy = async (
  token,
  payload,
  successCallbackFunction
) => {
  return apigateway({
    token: token,
    endpoint: backendApiEnums.ENDPOINTS.STRATEGY.UPDATE_STRATEGY,
    method: backendApiEnums.METHODS.PATCH,
    payload: payload,
    successCallback: successCallbackFunction,
    isDisplayResponsePopUp: true,
    successMessage: successMessagesEnums.STRATEGY.UPDATE_STRATEGY,
  });
};

export const deleteStrategy = async (
  token,
  payload,
  successCallbackFunction
) => {
  return apigateway({
    token: token,
    endpoint: backendApiEnums.ENDPOINTS.STRATEGY.DELETE_STRATEGY,
    method: backendApiEnums.METHODS.POST,
    payload: payload,
    successCallback: successCallbackFunction,
    isDisplayResponsePopUp: true,
    successMessage: successMessagesEnums.STRATEGY.DELETE_STRATEGY,
  });
};

export const uploadVideoCreative = async (token, payload, onUploadProgress) => {
  return apigateway({
    token: token,
    endpoint: backendApiEnums.ENDPOINTS.CAMPAIGN.UPLOAD_VIDEO_CREATIVE,
    method: backendApiEnums.METHODS.POST,
    payload: payload,
    contentType: "multipart/form-data",
    onUploadProgress,
  });
};

export const getUploadedVideos = async (token, payload, onUploadProgress) => {
  return apigateway({
    token: token,
    endpoint: backendApiEnums.ENDPOINTS.CAMPAIGN.GET_UPLOAD_VIDEO,
    method: backendApiEnums.METHODS.POST,
    payload: payload,
    contentType: "multipart/form-data",
    onUploadProgress,
  });
};

export const getStrategyByCampaignId = async (token, payload) => {
  return apigateway({
    token: token,
    endpoint: backendApiEnums.ENDPOINTS.STRATEGY.GET_STRATEGY_BY_CAMPAIGN_ID,
    method: backendApiEnums.METHODS.POST,
    payload: payload,
  });
};

export const getStrategyById = async (token, payload) => {
  return apigateway({
    token: token,
    endpoint: backendApiEnums.ENDPOINTS.STRATEGY.GET_STRATEGY_BY_ID,
    method: backendApiEnums.METHODS.POST,
    payload: payload,
  });
};


export const getLocation = async ( payload) => {
  return apigateway({
    endpoint: backendApiEnums.ENDPOINTS.STRATEGY.GET_LOCATION,
    method: backendApiEnums.METHODS.POST,
    payload: payload,
  });
};
