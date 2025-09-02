import axios, { AxiosResponse } from "axios"
import Cookies from "js-cookie"
import type { ApiParams, ApiResponse } from "./types"

const base = process.env.NEXT_PUBLIC_API_URL

const apiService = axios.create({
  baseURL: base,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
})

apiService.interceptors.request.use(
  (config) => {
    const token = Cookies.get("token")
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

// GET
// export const getApi = async <T = unknown>(
//   endpoint: string,
//   params?: ApiParams
// ): Promise<T> => {
//   const res = await apiService.get<T>(endpoint, { params });
//   return res.data; 
// };


export const getApi = async <T = unknown>(
  endpoint: string,
  config?: ApiParams & { responseType?: "json" | "blob" }
): Promise<T | AxiosResponse<T>> => {
  const res = await apiService.get<T>(endpoint, config);

 if (config?.responseType === "blob") {
    return res; // full response for file downloads
  }

  return res.data;
};

// POST - Updated to handle both JSON and FormData
export const postApi = async <T = unknown, D = any>(
  endpoint: string,
  data: D,
  isFile = false,
): Promise<T> => {
  const headers = isFile
    ? { "Content-Type": "multipart/form-data" }
    : { "Content-Type": "application/json" };

  const res = await apiService.post<T>(endpoint, data, { headers });
  return res.data; 
};

// PUT
export const putApi = async <T = unknown, D = Record<string, unknown>>(
  endpoint: string,
  data: D
): Promise<T> => {
  const res = await apiService.put<T>(endpoint, data);
  return res.data; 
};

// DELETE
export const deleteApi = async <T = unknown>(
  endpoint: string
): Promise<T> => {
  const res = await apiService.delete<T>(endpoint);
  return res.data; 
};
