import axiosInstance from "@/config/axios";

const CampaignApis = {
  CreateCampaign: (body) => {
    return axiosInstance.post("/campaigns", body);
  },
  CreateStrategy: (body) => {
    return axiosInstance.post("/ad-group", body);
  },
  getAllCampaigns: () => {
    return axiosInstance.get("/campaigns");
  },
};

export default CampaignApis;
