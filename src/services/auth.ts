import { axiosClient } from "@/configs/axios-client";

const checkEmail = async (email: string) => {
  try {
    const response = await axiosClient.post("/auth/check-email", { email });
    return response.data;
  } catch (error) {
    console.error("Lỗi kiểm tra email:", error);
    throw error;
  }
};

export { checkEmail };
