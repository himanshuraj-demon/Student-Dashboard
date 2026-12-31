"use client";

import { memo } from "react";
import Navbar from "./Navbar";
import MobileNav from "./MobileNav";

const Nav = () => {
  return (
    <>
      <Navbar />
      <MobileNav />
    </>
  );
};

export default memo(Nav);
