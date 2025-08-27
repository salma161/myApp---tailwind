import React from "react";

export default function About() {
  return (
    <div className="bg-second py-12 min-h-screen text-white about-sec">
      <div className="container w-[80%] mx-auto py-12">
        <div className="flex flex-col  items-center justify-center p-12">
          <h2 className="font-bold text-[40px] mt-10 mb-4 text-center">ABOUT COMPONENT</h2>
          <div className="flex items-center mb-8">
            <div className="bg-white border-1 border-white w-20 h-1 mx-2"></div>
            <i className="fa-solid fa-star mx-2"></i>
            <div className="bg-white border-1 border-white w-20 h-1 mx-2"></div>
          </div>
          <div className="row py-2 mb-5">
            <div className="w-full mb-5 lg:w-1/2 pe-2.5">
              Freelancer is a free bootstrap theme created by Route. The
              download includes the complete source files including HTML, CSS,
              and JavaScript as well as optional SASS stylesheets for easy
              customization.
            </div>
            <div className="w-full mb-5 lg:w-1/2 ps-2.5">
              Freelancer is a free bootstrap theme created by Route. The
              download includes the complete source files including HTML, CSS,
              and JavaScript as well as optional SASS stylesheets for easy
              customization.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
