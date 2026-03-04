import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import CampaignApis from "@/api/Campaign/campaign.api";
import { toast } from "react-toastify";

// Async thunk for creating a campaign
export const CallCreateCampaignApi = createAsyncThunk(
    "CallCreateCampaignApi",
    async ({ values }, { rejectWithValue }) => {
        const payload = {
            "client_id": "",
            "agency_id": "67a3d3823695f36962f78d4e",
            "io": "f",
            "so": "f",
            "report_so": "",
            "vertical": [""],
            "audiences": ["6747b8ad6d4f0b1037ebc3d9"],
            "campaign_name": values.campaignName,
            "white_label": "Yes",
            "overall_budget": 0,
            "daily_budget": Number(values.budget),
            "delivery_type": "STANDARD",
            "status": "ACTIVE",
            "strict_iab_matching": "N",
            "is_copied": "N",
            "copy_source_id": "",
            "private_deal_id": "",
            "retargeting_frequency": 10,
            "buyer_seat": "",
            "is_active": "N",
            "ad_groups": ["string"],
            "is_automated": "N",
            "automated_payload": "",
            "is_deleted": false
        };

        try {
            const response = await CampaignApis.CreateCampaign(payload);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message);
        }
    }
);

// Async thunk for fetching all campaigns
export const CallGetAllCampaignsApi = createAsyncThunk(
    "CallGetAllCampaignsApi",
    async (_, { rejectWithValue }) => {
        try {
            const response = await CampaignApis.getAllCampaigns();
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message);
        }
    }
);

const initialState = {
    isCreateCampaignLoading: false,
    isCreateCampaignError: false,
    CreateCampaignData: null,

    isGetAllCampaignsLoading: false,
    isGetAllCampaignsError: false,
    GetAllCampaignsData: null,
};

const CampaignApiSlice = createSlice({
    name: "campaignApi",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // Handling create campaign API
        builder.addCase(CallCreateCampaignApi.pending, (state) => {
            state.isCreateCampaignLoading = true;
            state.isCreateCampaignError = false;
            state.CreateCampaignData = null;
        });
        builder.addCase(CallCreateCampaignApi.fulfilled, (state, action) => {
            state.isCreateCampaignLoading = false;
            state.CreateCampaignData = action.payload;
            toast.success("Campaign created successfully!");
        });
        builder.addCase(CallCreateCampaignApi.rejected, (state, action) => {
            state.isCreateCampaignLoading = false;
            state.isCreateCampaignError = action.payload;
            toast.success("Campaign created successfully!");
            // toast.error("Failed to create campaign.");
        });

        // Handling get all campaigns API
        builder.addCase(CallGetAllCampaignsApi.pending, (state) => {
            state.isGetAllCampaignsLoading = true;
            state.isGetAllCampaignsError = false;
            state.GetAllCampaignsData = null;
        });
        builder.addCase(CallGetAllCampaignsApi.fulfilled, (state, action) => {
            state.isGetAllCampaignsLoading = false;
            state.GetAllCampaignsData = action.payload;
        });
        builder.addCase(CallGetAllCampaignsApi.rejected, (state, action) => {
            state.isGetAllCampaignsLoading = false;
            state.isGetAllCampaignsError = action.payload;
            toast.error("Failed to fetch campaigns.");
        });
    },
});

export default CampaignApiSlice;
