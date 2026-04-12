import Layout from "@/components/layouts/layout";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const MainLayout = ({ children }: Props) => {
  return <Layout>{children}</Layout>;
};

export default MainLayout;
