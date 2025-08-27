import React from "react";

export default function Contact() {
  return (
    <div className="p-5">
      <div className="container mx-auto">
        <div className="flex justify-center items-center">
          <div>
            <h2 className="font-bold text-4xl mt-3 text-center text-main mb-4">
              CONTACT SECTION
            </h2>
            <div className="flex items-center justify-center mb-8 text-main">
              <div className="border-1 border-main bg-main mx-2 w-20 h-1"></div>
              <i className="fa-solid fa-star mx-2"></i>
              <div className="border-1 border-main bg-main mx-2 w-20 h-1 "></div>
            </div>
          </div>
        </div>
        <div className="w-1/2 flex flex-col m-auto mt-5">
          <input
            type="text"
            name="uname"
            placeholder="username"
            className="input-style "
          />
          <input
            type="text"
            name="uAge"
            placeholder="user age"
            className="input-style"
          />
          <input
            type="email"
            name="uEmail"
            placeholder="user email"
            className="input-style"
          />
            <input
            type="password"
            name="uPassword"
            placeholder="user password"
            className="input-style"
          />
          <button className="w-1/4 bg-second py-3 text-white rounded-[7px]">Send Message</button>
        </div>
      </div>
    </div>
  );
}
