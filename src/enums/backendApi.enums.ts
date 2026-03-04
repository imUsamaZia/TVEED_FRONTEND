export const backendApiEnums = {
  METHODS: {
    GET: "GET",
    POST: "POST",
    PUT: "PUT",
    PATCH: "PATCH",
    DELETE: "DELETE",
  },
  ENDPOINTS: {
    AUTH: {
      LOGIN: "/auth/login",
      USER_DETAILS: "/auth/user",
      REGISTER: "/auth/register",
      AUTH: "/auth",
      UPDATE_PROFILE_INFO: "/auth/update-user",
      RESET_PASSWORD: "/auth/reset-password",
      RECOVER_PASSWORD: "/auth/recover-password",
      FORGET_PASSWORD: "/auth/forget-password",
      VERIFY_TOKEN: "/auth/update-status",
      VERIFY_EMAIL: "/auth/send-email",
    },

    CAMPAIGN: {
      GET_CAMPAIGN_BY_ID: "/compaign/id",
      LIST: "/compaign/list",
      CREATE: "/compaign/create",
      UPLOAD_VIDEO_CREATIVE: "/strategy/uploadVideoToS3",
      GET_UPLOAD_VIDEO: "/users/creatives",
      DELETE: "/compaign/delete",
      EDIT: "/compaign/update",
    },

    STRATEGY: {
      GET_STRATEGY_BY_CAMPAIGN_ID: "/strategy/listByCompaign",
      GET_STRATEGY_BY_ID: "/strategy/id",
      CREATE_STRATEGY: "/strategy/create",
      UPDATE_STRATEGY: "/strategy/update",
      DELETE_STRATEGY: "/strategy/delete",
      GET_LOCATION: "/location/fetch",
    },
  },
};
