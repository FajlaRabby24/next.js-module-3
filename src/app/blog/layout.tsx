import { ReactNode } from "react";

const BlogLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex items-start justify-between">
      <div>{children}</div>
      <div className="w-64">Sidebar</div>
    </div>
  );
};

export default BlogLayout;
