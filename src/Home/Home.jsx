import React from "react";
import homeImg from "../assets/images/avataaars.svg";

export default function Home() {
  return (
    <div className="min-h-screen bg-second text-white">
      <div className="container w-[80%] mx-auto">
        <div className="flex flex-col justify-center items-center p-12">
          <img src={homeImg} alt="avatar" className="w-[250px] mb-6" />

          <h1 className="font-bold text-[40px] mb-3">START FRAMEWORK</h1>
          <div className="flex items-center mb-6">
            <div className="bg-white border border-white  w-20 h-1 mx-2"></div>
            <i className="fa-solid fa-star mx-2"></i>
            <div className="bg-white border border-white w-20 h-1 mx-2"></div>
          </div>
          <p className="pb-5">Graphic Artist - Web Designer - Illustrator</p>
        </div>
      </div>
    </div>
  );
}
