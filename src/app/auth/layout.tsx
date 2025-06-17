import { PropsWithChildren } from "react";

const AuthLayout = ({ children }: PropsWithChildren) => {
  return <main className="bg-primary relative h-svh">{children}</main>;
};

export default AuthLayout;
