"use client";
import { createClient } from "@/utils/supabase/client";

export default function LoginPage() {
  const supabase = createClient();

  const handleLogin = async () => {
    // 1. Đăng nhập qua Supabase (Ví dụ dùng Google)
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });

    if (error) console.error("Lỗi đăng nhập:", error.message);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Chào mừng tới MUVIBE</h1>
      <button
        onClick={handleLogin}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg"
      >
        Đăng nhập với Google
      </button>
    </div>
  );
}
