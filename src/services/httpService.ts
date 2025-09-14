import axios from "axios";
import { getToken } from "../utils/auth";
// import { addToast } from "@heroui/toast";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

// axiosInstance.interceptors.response.use(null, (error) => {
//   const expectedError =
//     error.response && error.response >= 400 && error.response < 500;

//   if (!expectedError) {
//     addToast({
//         title: "Request error",
//         description: error.response.data.message,
//         color: "danger"
//     });
//   }

//   return Promise.reject(error);
// });

axiosInstance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default {
  get: axiosInstance.get,
  post: axiosInstance.post,
  put: axiosInstance.put,
  delete: axiosInstance.delete,
  patch: axiosInstance.patch
};