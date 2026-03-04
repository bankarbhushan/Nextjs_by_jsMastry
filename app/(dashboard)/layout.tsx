import Link from "next/link";
import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <nav>navbar from dashboard</nav>
      {children}
    </div>
  );
};

export default Layout;
