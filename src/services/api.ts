/* eslint-disable @typescript-eslint/no-explicit-any */
import { createClient } from "@/utils/supabase/client";
import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(async (config: any) => {
  const supabase = createClient();
  const { data: session } = await supabase.auth.getSession();

  if (session?.session?.access_token) {
    config.headers.Authorization = `Bearer ${session.session.access_token}`;
  } else {
    throw new Error("Unauthorized");
  }

  return config;
});

export default api;
