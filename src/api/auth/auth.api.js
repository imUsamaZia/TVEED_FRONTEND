import axiosInstance from "@/config/axios";

const AuthApis = {

    login: (body, additionalProps) => {
        return axiosInstance.post('/api/do-login', body, { additionalProps })
    },
    
    register: (body, additionalProps) => {
        return axiosInstance.post('/auth/register', body, { additionalProps })
    },

};



export default AuthApis;


