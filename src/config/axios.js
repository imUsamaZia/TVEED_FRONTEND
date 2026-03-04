import axios from 'axios';
import Cookies from 'js-cookie';
const publicRoutes = ["/login", "/signup", "/register"];

// Create an Axios instance
const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,         //process.env.NEXT_PUBLIC_API_BASE_URL, 
    headers: {
        "Content-Type": "application/json",
    },
});

// Request interceptor to inject token
axiosInstance.interceptors.request.use(
    (config) => {
        // Retrieve token from cookies
        const token = Cookies.get('token') || null;

        const isPublicRoute = publicRoutes.some((route) =>
            config.url.includes(route)
        );



        if (!isPublicRoute) {
            // Inject Authorization header if token exists
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },

);

// Response interceptor to handle global errors
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        // if (error.response?.status === 401) {
        //     // Redirect to login if token is invalid or expired
        //     if (typeof window !== 'undefined') {
        //         Cookies.remove('TeevdData');
        //         window.location.href = '/login';
        //     }
        // }
        return Promise.reject(error);
    }
);

export default axiosInstance;
