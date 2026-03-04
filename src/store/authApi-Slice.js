import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import AuthApis from "@/api/auth/auth.api";
import { login } from "@/api/auth/auth";

export const CallLoginApi = createAsyncThunk("CallLoginApi", async (body, { rejectWithValue }) => {

    try {
        const response = await login(body);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message)
    }
}
);


const AuthApiSlice = createSlice({
    name: "authApi",
    initialState: {
        userData: null,
        isLoading: false,
        isError: false,
    },

    extraReducers: (builder) => {
        builder.addCase(CallLoginApi.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
            state.userData = null;
        })
        builder.addCase(CallLoginApi.fulfilled, (state, action) => {
            state.isLoading = false;
            state.userData = action.payload;
        })
        builder.addCase(CallLoginApi.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = action.payload;
        })

    },
})



export default AuthApiSlice