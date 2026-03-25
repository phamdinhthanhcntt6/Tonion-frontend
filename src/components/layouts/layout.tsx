import { ReactNode } from "react";

import AppMenu from "@/components/features/layouts/menu";
import { LAYOUT_MAX_WIDTH_PX } from "@/configs/constants";
import { colors } from "@/configs/colors";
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
    <div
      className={cn("mx-auto flex min-h-screen w-full flex-col", className)}
      style={{
        maxWidth: LAYOUT_MAX_WIDTH_PX,
        backgroundColor: colors.background,
      }}
    >
      <Header />
      <AppMenu />
      <main className="min-h-0 flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
