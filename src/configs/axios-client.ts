import axios from "axios";

export const axiosClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor for Client: Browser handles cookies automatically (if they're standard session/auth cookies)
// But if you need to attach a manual token from cookies/localStorage, you do it here.
axiosClient.interceptors.request.use((config) => {
  // If your token is not HttpOnly and you want to send it manually:
  // const accessToken = getCookie("ACCESS_TOKEN");
  // if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // In client, we use window.location or next/navigation router if possible
      // but simple window.location works too if you want a hard redirect.
      window.location.href = "/auth/login";
    }
    return Promise.reject(error);
  }
);
