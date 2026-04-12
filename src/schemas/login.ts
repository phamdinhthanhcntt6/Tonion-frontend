import { z } from "zod";

export class LoginSchema {
  static bodyType = z.object({
    email: z.string().email("Địa chỉ email không hợp lệ"),
    password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
  });
}

export type LoginFormData = z.infer<typeof LoginSchema.bodyType>;
