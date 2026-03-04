import axiosInstance from "@/config/axios";
import { create } from "domain";




const AdvertiserApis = {
    getClients: () => {
        return axiosInstance.get('/clients')
    },
    createClients: (body) => {
        return axiosInstance.post('/clients', body)
    },
    updateClients: (id, body) => {
        return axiosInstance.put(`/clients/${id}`, body);
    },


    getAdvertisers: (params = {}) => {
        return axiosInstance.get('/advertiser/list', { params });
    },
    createAdvertiser: (body) => {
        return axiosInstance.post('/advertiser/create', body);
    },
    updateAdvertiser: (body) => {
        return axiosInstance.post(`/advertiser/update`, body);
    },
    deleteAdvertiser: (body) => {
        return axiosInstance.post(`/advertiser/delete`, body);
    }


};



export default AdvertiserApis;
