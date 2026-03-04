import { backendApiEnums } from "@/enums/backendApi.enums";
import { successMessagesEnums } from "@/enums/successMessages.enum";
import { apigateway } from "@/gateways/apigateway";

export const campaignList = async (token, payload) => {
  return apigateway({
    token: token,
    endpoint: backendApiEnums.ENDPOINTS.CAMPAIGN.LIST,
    method: backendApiEnums.METHODS.POST,
    payload: payload,
  });
};

export const getCampaignById = async (token, payload) => {
  return apigateway({
    token: token,
    endpoint: backendApiEnums.ENDPOINTS.CAMPAIGN.GET_CAMPAIGN_BY_ID,
    method: backendApiEnums.METHODS.POST,
    payload: payload,
  });
};

export const createCampaign = async (
  token,
  payload,
  successCallbackFunction
) => {
  return apigateway({
    token: token,
    endpoint: backendApiEnums.ENDPOINTS.CAMPAIGN.CREATE,
    method: backendApiEnums.METHODS.POST,
    payload: payload,
    isDisplayResponsePopUp: true,
    successCallback: successCallbackFunction,
    successMessage: successMessagesEnums.CAMPAIGN.CREATE,
  });
};


export const editCampaign = async (token, payload, successCallbackFunction , msg) => {
  return apigateway({
    token: token,
    endpoint: backendApiEnums.ENDPOINTS.CAMPAIGN.EDIT,
    method: backendApiEnums.METHODS.PATCH,
    payload: payload,
    isDisplayResponsePopUp: true,
    successCallback: successCallbackFunction,
    successMessage: msg? successMessagesEnums.CAMPAIGN.EDIT : successMessagesEnums.CAMPAIGN.CREATE,
  });
};

export const deleteCampaign = async (
  token,
  payload,
  successCallbackFunction
) => {
  return apigateway({
    token: token,
    endpoint: backendApiEnums.ENDPOINTS.CAMPAIGN.DELETE,
    method: backendApiEnums.METHODS.POST,
    payload: payload,
    isDisplayResponsePopUp: true,
    successCallback: successCallbackFunction,
    successMessage: successMessagesEnums.CAMPAIGN.DELETE,
  });
};
