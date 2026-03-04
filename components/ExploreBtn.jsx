"use client";
import React from "react";
import Image from "next/image";
import imgsrc from "../icons/arrow-down.svg";
const ExploreBtn = () => {
  return (
    <div type="button" id="explore-btn" className="mt-7 mx-auto">
      <a href="#event">
        Explore Event
        <Image src={imgsrc} alt="arrow-down" width={24} height={24} />
      </a>
    </div>
  );
};

export default ExploreBtn;
