"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/services/api"; // Axios instance đã có Interceptor của bạn
import { createClient } from "@/utils/supabase/client";

export default function AuthCallback() {
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const supabase = createClient();
    let isSyncing = false;

    // Hàm thực hiện đồng bộ báo qua backend
    const syncWithBackend = async () => {
      if (isSyncing) return;
      isSyncing = true;
      try {
        console.log("⏳ Bắt đầu gọi API đồng bộ...");
        // API Interceptor sẽ lấy access token hiện tại gắn vào header
        const response = await api.post("/auth/sync");
        console.log("✅ Đồng bộ thành công:", response.data);
        router.push("/");
      } catch (error) {
        console.error("❌ Lỗi đồng bộ dữ liệu:", error);
        setErrorMsg("Lỗi đồng bộ dữ liệu với Backend.");
        setTimeout(() => router.push("/auth/login?error=sync_failed"), 3000);
      }
    };
    

    // Kiểm tra trực tiếp session nếu mã exchange đã được lưu kịp
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        syncWithBackend();
      }
    });

    // Lắng nghe trạng thái đăng nhập phòng khi session đang đợi xử lý background (PKCE exchange)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session) {
        syncWithBackend();
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
      <p className="text-lg font-medium">
        {errorMsg || "Đang hoàn tất đăng nhập và đồng bộ dữ liệu..."}
      </p>
    </div>
  );
}
