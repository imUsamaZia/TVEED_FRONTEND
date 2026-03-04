import axiosInstance from "@/config/axios";




const CompleteRegistrationApis = {
    CreateAgency: (body) => { return axiosInstance.post('/agencies', body) },
    CreateClient: (body) => { return axiosInstance.post('/clients', body) },

};


export default CompleteRegistrationApis;