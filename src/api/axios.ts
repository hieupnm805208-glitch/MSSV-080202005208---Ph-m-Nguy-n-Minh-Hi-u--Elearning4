import axios, { InternalAxiosRequestConfig, AxiosResponse } from 'axios';

// Khởi tạo Axios Instance với biến môi trường
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Xây dựng API Private: Tự động đính kèm Token vào Header
axiosInstance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Xây dựng cấu trúc chuẩn Response: success, data, message
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    return {
      success: true,
      status: response.status,
      data: response.data,
      message: "Thao tác thành công"
    } as any;
  },
  (error: any) => {
    const errorResponse = {
      success: false,
      status: error.response?.status || 500,
      message: error.response?.data?.message || "Lỗi kết nối hệ thống"
    };
    return Promise.reject(errorResponse);
  }
);

export default axiosInstance;
