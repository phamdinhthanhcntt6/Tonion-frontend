import GoogleLoginButton from "@/components/features/auth/google-login-button";
import SignUpForm from "@/components/features/auth/signup/signup-form";
import { Button } from "@/components/ui/button";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign Up",
  openGraph: {
    title: "Sign Up | Tonion",
  },
};

const SignUpPage = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-y-4 w-full! px-4">
      <p className="font-semibold text-2xl">Get started for free</p>
      <span>
        Already have an account?&nbsp;
        <Link href={"/auth/login"}>
          <span className="underline hover:text-[#0ABFAC]">Login</span>
        </Link>
      </span>
      <div className="flex gap-x-4 w-full">
        <div className="flex gap-x-4 w-full">
          <GoogleLoginButton />
        </div>
        <Button className="bg-white! text-black! hidden">Facebook</Button>
        <Button className="bg-white! text-black! hidden">Apple</Button>
      </div>
      <div className="flex items-center gap-x-2">
        <p>or</p>
      </div>
      <SignUpForm />
    </div>
  );
};

export default SignUpPage;
