import GoogleLoginButton from "@/components/features/auth/login/google-login-button";
import LoginForm from "@/components/features/auth/login/login-form";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Login | Tonion",
  openGraph: {
    title: "Login | Tonion",
  },
};

const LoginPage = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-y-4 w-full! px-4">
      <p className="font-semibold text-2xl">Welcome back</p>
      <span>
        Don&apos;t have an account?&nbsp;
        <Link href={"/auth/signup"}>
          <span className="underline hover:text-[#0ABFAC]">Sign up</span>
        </Link>
      </span>

      <div className="flex gap-x-4 w-full">
        <GoogleLoginButton />
      </div>

      <div className="flex items-center gap-x-2">
        <p>or</p>
      </div>

      <LoginForm />
    </div>
  );
};

export default LoginPage;
