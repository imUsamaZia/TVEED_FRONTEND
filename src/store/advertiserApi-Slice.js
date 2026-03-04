import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import AdvertiserApis from "@/api/advertiser/advertiser.api";
import { toast } from "react-toastify";

// Async thunk for fetching all clients
export const CallGetAllClientsApi = createAsyncThunk(
    "advertiser/CallGetAllClientsApi",
    async (_, { rejectWithValue }) => {
        try {
            const response = await AdvertiserApis.getClients();
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message);
        }
    }
);

// Async thunk for creating a client
export const CallCreateClientApi = createAsyncThunk(
    "advertiser/CallCreateClientApi",
    async (clientData, { rejectWithValue }) => {
        try {
            const response = await AdvertiserApis.createClients(clientData);
            return response.data;
        } catch (error) {
            console.log(error);
            return rejectWithValue(error.response?.data?.message);
        }
    }
);

// Async thunk for updating a client
export const CallUpdateClientApi = createAsyncThunk(
    "advertiser/CallUpdateClientApi",
    async ({ id, clientData }, { rejectWithValue }) => {
        try {
            const response = await AdvertiserApis.updateClients(id, clientData);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message);
        }
    }
);

// Async thunk for fetching all advertisers
export const CallGetAllAdvertisersApi = createAsyncThunk(
    "advertiser/CallGetAllAdvertisersApi",
    async (params = {}, { rejectWithValue }) => {
        try {
            const response = await AdvertiserApis.getAdvertisers(params);

            // return the full results object (may contain advertiser array and pagination meta)
            return response.data.data.results;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message);
        }
    }
);

// Async thunk for creating an advertiser
export const CallCreateAdvertiserApi = createAsyncThunk(
    "advertiser/CallCreateAdvertiserApi",
    async (advertiserData, { rejectWithValue }) => {
        try {
            const response = await AdvertiserApis.createAdvertiser(advertiserData);
            return response.data.data.results.advertiser;
        } catch (error) {
            console.log(error)
            return rejectWithValue(error.response?.data?.data.results.error);
        }
    }
);

// Async thunk for updating an advertiser
export const CallUpdateAdvertiserApi = createAsyncThunk(
    "advertiser/CallUpdateAdvertiserApi",
    async (advertiserData, { rejectWithValue }) => {
        try {
            const response = await AdvertiserApis.updateAdvertiser(advertiserData);
            return response.data.data.results.advertiser;
        } catch (error) {
            return rejectWithValue(error.response?.data?.data.results.error);
        }
    }
);

// Async thunk for deleting an advertiser
export const CallDeleteAdvertiserApi = createAsyncThunk(
    "advertiser/CallDeleteAdvertiserApi",
    async (advertiserData, { rejectWithValue }) => {
        try {
            const response = await AdvertiserApis.deleteAdvertiser(advertiserData);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message);
        }
    }
);

const initialState = {
    // Get all clients state
    isGetAllClientsLoading: false,
    isGetAllClientsError: false,
    getAllClientsData: null,

    // Create client state
    isCreateClientLoading: false,
    isCreateClientError: false,
    createClientData: null,

    // Update client state
    isUpdateClientLoading: false,
    isUpdateClientError: false,
    updateClientData: null,

    // Get all advertisers state
    isGetAllAdvertisersLoading: false,
    isGetAllAdvertisersError: false,
    getAllAdvertisersData: null,

    // Create advertiser state
    isCreateAdvertiserLoading: false,
    isCreateAdvertiserError: false,
    createAdvertiserData: null,

    // Update advertiser state
    isUpdateAdvertiserLoading: false,
    isUpdateAdvertiserError: false,
    updateAdvertiserData: null,

    // Delete advertiser state
    isDeleteAdvertiserLoading: false,
    isDeleteAdvertiserError: false,
    deleteAdvertiserData: null,
};

const AdvertiserApiSlice = createSlice({
    name: "advertiserApi",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // Handling get all clients
        builder
            .addCase(CallGetAllClientsApi.pending, (state) => {
                state.isGetAllClientsLoading = true;
                state.isGetAllClientsError = false;
                state.getAllClientsData = null;
            })
            .addCase(CallGetAllClientsApi.fulfilled, (state, action) => {
                state.isGetAllClientsLoading = false;
                state.getAllClientsData = action.payload;
            })
            .addCase(CallGetAllClientsApi.rejected, (state, action) => {
                state.isGetAllClientsLoading = false;
                state.isGetAllClientsError = action.payload;
                // toast.error("Failed to fetch clients.");
            })

            // Handling create client
            .addCase(CallCreateClientApi.pending, (state) => {
                state.isCreateClientLoading = true;
                state.isCreateClientError = false;
                state.createClientData = null;
            })
            .addCase(CallCreateClientApi.fulfilled, (state, action) => {
                state.isCreateClientLoading = false;
                state.createClientData = action.payload;
                if (state.getAllClientsData && Array.isArray(state.getAllClientsData.clients)) {
                    state.getAllClientsData.clients = [action.payload, ...state.getAllClientsData.clients];
                } else {
                    state.getAllClientsData = { clients: [action.payload] };
                }
                toast.success("Client created successfully!");
            })
            .addCase(CallCreateClientApi.rejected, (state, action) => {
                state.isCreateClientLoading = false;
                state.isCreateClientError = action.payload;
                toast.error(action.payload);
            })

            // Handling update client
            .addCase(CallUpdateClientApi.pending, (state) => {
                state.isUpdateClientLoading = true;
                state.isUpdateClientError = false;
                state.updateClientData = null;
            })
            .addCase(CallUpdateClientApi.fulfilled, (state, action) => {
                state.isUpdateClientLoading = false;
                state.updateClientData = action.payload;
                toast.success("Client updated successfully!");
            })
            .addCase(CallUpdateClientApi.rejected, (state, action) => {
                state.isUpdateClientLoading = false;
                state.isUpdateClientError = action.payload;
                toast.error("Failed to update client.");
            })

            // Handling get all advertisers
            .addCase(CallGetAllAdvertisersApi.pending, (state) => {
                state.isGetAllAdvertisersLoading = true;
                state.isGetAllAdvertisersError = false;
                state.getAllAdvertisersData = null;
            })
            .addCase(CallGetAllAdvertisersApi.fulfilled, (state, action) => {
                state.isGetAllAdvertisersLoading = false;
                state.getAllAdvertisersData = action.payload; // expected to include { advertiser: [...], total: number }
            })
            .addCase(CallGetAllAdvertisersApi.rejected, (state, action) => {
                state.isGetAllAdvertisersLoading = false;
                state.isGetAllAdvertisersError = action.payload;
                // toast.error("Failed to fetch advertisers.");
            })

            // Handling create advertiser
            .addCase(CallCreateAdvertiserApi.pending, (state) => {
                state.isCreateAdvertiserLoading = true;
                state.isCreateAdvertiserError = false;
                state.createAdvertiserData = null;
            })
            .addCase(CallCreateAdvertiserApi.fulfilled, (state, action) => {
                state.isCreateAdvertiserLoading = false;
                state.createAdvertiserData = action.payload;
                // If we have paginated data shape, add the new advertiser to front of the advertiser array
                if (state.getAllAdvertisersData && Array.isArray(state.getAllAdvertisersData.advertiser)) {
                    state.getAllAdvertisersData.advertiser = [action.payload, ...state.getAllAdvertisersData.advertiser];
                    if (typeof state.getAllAdvertisersData.total === 'number') {
                        state.getAllAdvertisersData.total += 1;
                    }
                } else {
                    state.getAllAdvertisersData = { advertiser: [action.payload], total: 1 };
                }
            })
            .addCase(CallCreateAdvertiserApi.rejected, (state, action) => {
                state.isCreateAdvertiserLoading = false;
                state.isCreateAdvertiserError = action.payload;
                toast.error(action.payload);
            })

            // Handling update advertiser
            .addCase(CallUpdateAdvertiserApi.pending, (state) => {
                state.isUpdateAdvertiserLoading = true;
                state.isUpdateAdvertiserError = false;
                state.updateAdvertiserData = null;
            })
            .addCase(CallUpdateAdvertiserApi.fulfilled, (state, action) => {
                state.isUpdateAdvertiserLoading = false;
                state.updateAdvertiserData = action.payload;
                toast.success("Advertiser updated successfully!");
            })
            .addCase(CallUpdateAdvertiserApi.rejected, (state, action) => {
                state.isUpdateAdvertiserLoading = false;
                state.isUpdateAdvertiserError = action.payload;
               toast.error(action.payload);
            })

            // Handling delete advertiser
            .addCase(CallDeleteAdvertiserApi.pending, (state) => {
                state.isDeleteAdvertiserLoading = true;
                state.isDeleteAdvertiserError = false;
                state.deleteAdvertiserData = null;
            })
            .addCase(CallDeleteAdvertiserApi.fulfilled, (state, action) => {
                state.isDeleteAdvertiserLoading = false;
                state.deleteAdvertiserData = action.payload;
                const deletedItemId = action.meta.arg.id;
                if (state.getAllAdvertisersData && Array.isArray(state.getAllAdvertisersData.advertiser)) {
                    state.getAllAdvertisersData.advertiser = state.getAllAdvertisersData.advertiser.filter(
                        (advertiser) => advertiser.id !== deletedItemId
                    );
                    if (typeof state.getAllAdvertisersData.total === 'number') {
                        state.getAllAdvertisersData.total = Math.max(0, state.getAllAdvertisersData.total - 1);
                    }
                }


            })
            .addCase(CallDeleteAdvertiserApi.rejected, (state, action) => {
                state.isDeleteAdvertiserLoading = false;
                state.isDeleteAdvertiserError = action.payload;
                toast.error("Failed to delete advertiser.");
            });
    },
});

export default AdvertiserApiSlice;