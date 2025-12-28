import { setCredentials, setIsLoggedIn } from "../store";
import { axiosInstance } from "./axios";

const setToken = (token) => {
    localStorage.setItem("accessToken", token);
    axiosInstance.defaults.headers.common.Authorization = `Bearer ${token}`;
};

export const loginUser = async (credentials, dispatch) => {
    const response = await axiosInstance.post("/auth/login", credentials);
    const status = response.status;
    const message = response.data.message;
    const { accessToken, refreshToken, id, ...user } = response.data.data;
    setToken(accessToken);
    localStorage.setItem('userId', id)
    dispatch(setCredentials({ user, accessToken, refreshToken }));
    dispatch(setIsLoggedIn(true));
    return { status, message, user };
};

export const forgotPassword = async (email) => {
    const response = await axiosInstance.post("/auth/forgot-password", {
        email,
    });
    return { ...response.data, status: response.status };
};

export const verifyCode = async (code) => {
    const email = localStorage.getItem("email");
    const response = await axiosInstance.put("/auth/verify-otp", {
        email,
        code,
    });
    return { ...response.data, status: response.status };
};

export const resetPassword = async (newPassword) => {
    const email = localStorage.getItem("email");
    const code = localStorage.getItem("code");
    const response = await axiosInstance.patch("/auth/change-password", {
        email,
        initialLogin: false,
        newPassword,
        code,
    });
    return { ...response.data, status: response.status };
};
