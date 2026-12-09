import { ReactNode } from "react";

const Content = ({ children }: { children: ReactNode }) => {
  return <section className="w-full">{children}</section>;
};

export default Content;
