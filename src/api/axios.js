import axios from "axios";
import Cookies from "js-cookie";

const baseURL = "https://test-api.squadinc.co/email-list/v1/api";

const axiosInstance = axios.create({
    baseURL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Request interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        let token;
        const userData = Cookies.get('userData');
    
        if (userData) {
            try {
                const parsedData = JSON.parse(userData);
                token = parsedData.token;
            } catch (error) {
                console.error("Error parsing userData cookie:", error);
            }
        }

        if (token) {
            config.headers["Authorization"] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor
axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        const status = error?.response?.status;
        const url = originalRequest?.url || "";

        const isLoginRequest = url.includes("/auth/login");

        if (
            status === 401 &&
            !originalRequest?._retry &&
            !isLoginRequest
        ) {
            originalRequest._retry = true;

            localStorage.removeItem("active_user");
            Cookies.remove("userData");

            window.location.replace("/");
        }

        return Promise.reject(error);
    }
);

export { axiosInstance };
