// store.js
import { configureStore } from '@reduxjs/toolkit';
import AuthApiSlice from './authApi-Slice';
import CompleteRegistrationApiSlice from './completeRegistrationApi-Slice';
import CampaignApiSlice from './campaignApi-Slice'
import AdvertiserApiSlice from './advertiserApi-Slice';

const store = configureStore({
    reducer: {
        authApi: AuthApiSlice.reducer,
        completeRegistrationApi: CompleteRegistrationApiSlice.reducer,
        campaignApi: CampaignApiSlice.reducer,
        advertiserApi: AdvertiserApiSlice.reducer,
    },
});

export default store;
