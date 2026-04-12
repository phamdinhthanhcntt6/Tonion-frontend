"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./logo";

const Menu = () => {
  const pathname = usePathname();

  const isActivePath = (path: string) => {
    return pathname === path;
  };

  const menus = [
    { key: "music", href: "/music", label: "Music" },
    { key: "video", href: "/video", label: "Video" },
    { key: "logo", href: "/", label: "LOGO" },
    { key: "marketplace", href: "/marketplace", label: "Marketplace" },
    { key: "voting", href: "/voting", label: "Voting" },
  ];

  return (
    <div className="bg-[#f6f7f6] flex justify-around items-center px-2 relative shadow-sm">
      {menus.map((item: { key: string; label: string; href: string }) => (
        <div key={item.key} className="flex items-center justify-center">
          {item.key === "logo" ? (
            <Logo label={item.label} />
          ) : (
            <Link href={item.href} className={``}>
              <Button
                variant={"ghost"}
                className={`font-bold text-xl text-[#A1ABB2] ${isActivePath(item.href) ? "text-[#0ABFAC]!" : ""} hover:text-[#0ABFAC] transition-colors`}
              >
                {item.label}
              </Button>
            </Link>
          )}
        </div>
      ))}
    </div>
  );
};

export default Menu;
