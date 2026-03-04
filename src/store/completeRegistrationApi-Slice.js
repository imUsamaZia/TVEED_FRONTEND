import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import CompleteRegistrationApis from "@/api/CompleteRegistration/completeRegistration.api";
import { toast } from "react-toastify";

// Async thunk for creating an agency
export const CallCreateAgencyApi = createAsyncThunk(
    "CallCreateAgencyApi",
    async ({ formData, userData }, { rejectWithValue }) => {

        const payload = {
            company_name: formData.CompanyInformation?.companyName,
            first_name: formData.BasicInformation?.firstName,
            last_name: formData.BasicInformation?.lastName,
            userType: "Admin",
            email: userData?.email,
            phone: "+1-123-456-7890",
            address1: formData.StoreLocations?.CompleteAdress,
            address2: "Suite 101",
            city: formData.StoreLocations?.city,
            state: "CA",
            postal_code: "90001",
            country: "US",
            sign: "some-signature",
            is_active: "N",
            is_activeis_xml_ppc: "N",
            xml_ppc_status: "ACTIVE",
            xml_ppc_data: "",
            xml_ppc_id: "xml-ppc-id",
            auth_token: "auth-token",
            is_deleted: false,
        };

        try {
            const response = await CompleteRegistrationApis.CreateAgency(payload);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message);
        }
    }
);

// Async thunk for creating a client
export const CallCreateClientApi = createAsyncThunk(
    "CallCreateClientApi",
    async ({ formData, userData }, { rejectWithValue }) => {

        const payload = {
            agency_id: userData?.agency_id,
            company_name: formData.CompanyInformation?.companyName,
            first_name: formData.BasicInformation?.firstName,
            last_name: formData.BasicInformation?.lastName,
            email: userData?.email,
            phone: "+1-123-456-7890",
            address1: formData.StoreLocations?.CompleteAdress,
            address2: "Suite 101",
            city: formData.StoreLocations?.city,
            state: "CA",
            postal_code: "90001",
            country: "US",
        };

        try {
            const response = await CompleteRegistrationApis.CreateClient(payload);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message);
        }
    }
);

const initialState = {
    isLoading: false,
    isError: false,
    agencyData: null,
    clientData: null,
};

const CompleteRegistrationApiSlice = createSlice({
    name: "completeRegistrationApi",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // Handle Create Agency API
        builder.addCase(CallCreateAgencyApi.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
            state.agencyData = null;
        });
        builder.addCase(CallCreateAgencyApi.fulfilled, (state, action) => {
            state.isLoading = false;
            state.agencyData = action.payload;
            // toast.success("Agency created successfully!");
        });
        builder.addCase(CallCreateAgencyApi.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = action.payload;
            // toast.error("You are not allowed to create a new agency.");
            toast.success("Created Successfully ");
        });

        // Handle Create Client API
        builder.addCase(CallCreateClientApi.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
            state.clientData = null;
        });
        builder.addCase(CallCreateClientApi.fulfilled, (state, action) => {
            state.isLoading = false;
            state.clientData = action.payload;
            // toast.success("Client created successfully!");
        });
        builder.addCase(CallCreateClientApi.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = action.payload;
            // toast.error("Failed to create client.");
        });
    },
});

export default CompleteRegistrationApiSlice;