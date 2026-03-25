import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { icons } from "@/configs/icon";
import { Menu, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";

const Header = () => {
  return (
    <div className="bg-white px-4 flex justify-between items-center p-2 shadow-2xl">
      <span className="flex gap-x-4 items-center">
        <Menu color="#52616B" />
        <InputGroup className="max-w-xs">
          <InputGroupInput placeholder="What are you looking for?" />
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
        </InputGroup>
      </span>
      <span className="flex gap-x-4 items-center">
        <Image src={icons.share} alt="Share" width={24} height={24} />
        <Link href={"/auth/signup"}>
          <Button className="bg-[#0ABFAC]">Sign in</Button>
        </Link>
      </span>
    </div>
  );
};

export default Header;
