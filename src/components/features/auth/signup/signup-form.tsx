/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { axiosClient } from "@/configs/axios-client";
import { EMAIL_REGEX } from "@/configs/constants";
import { SignupSchema } from "@/schemas/signup";
import { checkEmail } from "@/services/auth";
import { createClient } from "@/utils/supabase/client";

const SignUpForm = () => {
  const router = useRouter();
  const supabase = createClient();

  const [isEmailAvailable, setIsEmailAvailable] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [lastCheckedEmail, setLastCheckedEmail] = useState("");

  const form = useForm<z.infer<typeof SignupSchema.bodyType>>({
    resolver: zodResolver(SignupSchema.bodyType),
    defaultValues: { email: "", password: "" },
    mode: "onChange",
  });

  const emailValue = form.watch("email");
  const { errors, isSubmitting } = form.formState;

  // --- LUỒNG DEBOUNCE CHECK EMAIL ---
  useEffect(() => {
    if (!emailValue || !EMAIL_REGEX.test(emailValue) || errors.email) {
      setIsEmailAvailable(false);
      setIsChecking(false);
      return;
    }
    if (emailValue === lastCheckedEmail) {
      setIsEmailAvailable(true);
      return;
    }

    setIsChecking(true);
    const delayDebounceFn = setTimeout(async () => {
      try {
        await checkEmail(emailValue);
        setIsEmailAvailable(true);
        setLastCheckedEmail(emailValue);
      } catch (error: any) {
        setIsEmailAvailable(false);
        form.setError("email", {
          type: "manual",
          message: error.response?.data?.message || "Email đã được sử dụng.",
        });
      } finally {
        setIsChecking(false);
      }
    }, 1000);

    return () => clearTimeout(delayDebounceFn);
  }, [emailValue, errors.email, lastCheckedEmail, form]);

  // --- LUỒNG SUBMIT (FIX LỖI SESSION NULL) ---
  const onSubmit = async (values: z.infer<typeof SignupSchema.bodyType>) => {
    try {
      console.log("1. Đang gọi Supabase SignUp...");
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
      });

      if (authError) throw authError;

      console.log("2. Kết quả từ Supabase:", authData);

      // TRƯỜNG HỢP 1: CÓ SESSION (Thành công mỹ mãn)
      if (authData.session) {
        console.log("3. Có Session! Đang đồng bộ Backend...");
        await axiosClient.post(
          "/auth/sync-initial",
          {},
          {
            headers: {
              Authorization: `Bearer ${authData.session.access_token}`,
            },
          },
        );
        toast.success("Đăng ký và đồng bộ thành công!");
        router.push("/complete-profile");
      }

      // TRƯỜNG HỢP 2: SESSION NULL (Do chưa xác nhận Email)
      else if (authData.user) {
        console.warn("⚠️ Session bị NULL dù User đã tạo xong.");

        // Thông báo chi tiết cho bạn (Developer)
        toast("User đã tạo nhưng cần xác nhận Email", {
          description:
            "Vào Supabase -> Auth -> Users -> Bấm vào User -> Chọn 'Confirm User' để lấy Session.",
          duration: 10000,
          action: {
            label: "Tôi đã hiểu",
            onClick: () => console.log("Hãy xác nhận user trong dashboard"),
          },
        });
      }
    } catch (error: any) {
      console.error("❌ Lỗi SignUp:", error);
      toast.error(error.message || "Lỗi không xác định");
    }
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col gap-y-4 w-full"
    >
      <div className="flex flex-col gap-6">
        <div className="grid gap-2">
          <div className="flex justify-between items-center h-5">
            <Label htmlFor="email">Email</Label>
            {isChecking && (
              <span className="text-[10px] flex items-center gap-1 text-[#0ABFAC] animate-pulse">
                <Loader2 className="w-3 h-3 animate-spin" /> Đang check...
              </span>
            )}
            {!isChecking && isEmailAvailable && (
              <span className="text-[10px] flex items-center gap-1 text-green-500">
                <CheckCircle2 className="w-3 h-3" /> Email OK
              </span>
            )}
          </div>
          <Input
            id="email"
            {...form.register("email")}
            className={
              isEmailAvailable
                ? "border-green-500 focus-visible:ring-green-500"
                : ""
            }
          />
          {errors.email && (
            <span className="text-xs text-red-500 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3" /> {errors.email.message}
            </span>
          )}
        </div>

        {isEmailAvailable && !isChecking && (
          <div className="grid gap-2 animate-in fade-in slide-in-from-top-2">
            <Label htmlFor="password">Mật khẩu</Label>
            <Input
              id="password"
              type="password"
              {...form.register("password")}
              autoFocus
            />
            {errors.password && (
              <span className="text-xs text-red-500">
                {errors.password.message}
              </span>
            )}
          </div>
        )}
      </div>

      <Button
        type="submit"
        disabled={!isEmailAvailable || isChecking || isSubmitting}
        className="bg-[#0ABFAC] hover:bg-[#08a696] w-full mt-4"
      >
        {isSubmitting ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          "Đăng ký ngay"
        )}
      </Button>
    </form>
  );
};

export default SignUpForm;
