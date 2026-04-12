// lib/axios-server.ts
import axios from "axios";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const axiosServer = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// 1. Interceptor Request: Tự động đính kèm Token và Ngôn ngữ từ Cookie
axiosServer.interceptors.request.use(async (config) => {
  // Lấy cookie trên server. Lưu ý: Next.js 15 yêu cầu dùng await cookies()
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("ACCESS_TOKEN")?.value;

  // Lấy ngôn ngữ từ cookie thay vì localStorage
  //   const language = cookieStore.get("APP_LOCALE")?.value ?? "en";

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  //   config.headers["Accept-Language"] = language === "vi" ? "vi-VN" : language;

  return config;
});

// 2. Interceptor Response: Bắt lỗi 401 để đá về trang login
axiosServer.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Vì không thể set cookie token mới ở đây, nếu vẫn dính 401
      // (tức là Middleware đã thất bại trong việc refresh token),
      // ta buộc phải đẩy người dùng ra trang đăng nhập.
      redirect("/auth/login");
    }

    // Log lỗi ở terminal server
    console.error("Server Component API Error:", error.message);
    return Promise.reject(error);
  },
);
