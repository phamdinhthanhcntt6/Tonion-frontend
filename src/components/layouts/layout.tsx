import { ReactNode } from "react";

import AppMenu from "@/components/features/layouts/menu";
import { LAYOUT_MAX_WIDTH_PX } from "@/configs/constants";
import { cn } from "@/lib/utils";

import Footer from "./footer";
import Header from "./header";

interface Props {
  children: ReactNode;
  className?: string;
}

const Layout = (props: Props) => {
  const { children, className } = props;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div
        className={cn("mx-auto flex w-full flex-col flex-1", className)}
        style={{
          maxWidth: LAYOUT_MAX_WIDTH_PX,
        }}
      >
        <AppMenu />
        <main className="flex-1">{children}</main>
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
