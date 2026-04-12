"use client";

import { createClient } from "@/utils/supabase/client";
import { Button } from "@/components/ui/button";
import { icons } from "@/configs/icon";
import Image from "next/image";

const GoogleLoginButton = () => {
  const supabase = createClient();

  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  };

  return (
    <Button
      onClick={handleLogin}
      className="bg-white! text-black! flex-1 border-black"
    >
      <Image src={icons.google} alt="google" width={24} height={24} />
      Login with Google
    </Button>
  );
};

export default GoogleLoginButton;
