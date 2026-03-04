import Link from "next/link";
import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <nav>nav bar of the root</nav>
      {children}
      <footer>
        <p>Copyright 2026</p>
      </footer>
    </div>
  );
};

export default Layout;
