import { ReactNode } from "react";

const AuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body>
        <h3>auth layout</h3>
        {children}
      </body>
    </html>
  );
};

export default AuthLayout;
