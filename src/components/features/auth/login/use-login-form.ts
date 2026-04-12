import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { LoginSchema, type LoginFormData } from "@/schemas/login";
import { createClient } from "@/utils/supabase/client";

export const useLoginForm = () => {
  const router = useRouter();
  const supabase = createClient();

  const form = useForm<LoginFormData>({
    resolver: zodResolver(LoginSchema.bodyType),
    defaultValues: { email: "", password: "" },
    mode: "onSubmit",
  });

  const { isSubmitting } = form.formState;

  const onSubmit = async (values: LoginFormData) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    });

    if (error) {
      toast.error(error.message || "Email hoặc mật khẩu không đúng.");
      return;
    }

    if (data.session) {
      toast.success("Đăng nhập thành công!");
      router.push("/");
      router.refresh();
    }
  };

  return {
    form,
    isSubmitting,
    onSubmit: form.handleSubmit(onSubmit),
  };
};

