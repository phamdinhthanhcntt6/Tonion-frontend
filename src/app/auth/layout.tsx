import Logo from "@/components/features/layouts/logo";
import { Card } from "@/components/ui/card";
import { images } from "@/configs/image";
import Image from "next/image";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const AuthLayout = ({ children }: Props) => {
  return (
    <div className="bg-white h-screen flex justify-center items-center">
      <Card className="flex items-center flex-row justify-between p-4">
        <div className="flex flex-col justify-center items-center w-full min-w-90">
          <Logo label="LOGO" className="my-5" />
          <div className="mt-5 w-full">{children}</div>
        </div>
        <Image
          src={images.image_auth}
          alt="image_auth"
          width={10}
          height={10}
          loading="lazy"
          className="h-full object-cover w-full max-lg:hidden"
        />
      </Card>
    </div>
  );
};

export default AuthLayout;
