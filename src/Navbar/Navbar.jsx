import React from "react";
import { Link, NavLink } from "react-router-dom";
import Portofolio from "./../Portofolio/Portofolio";
import Contact from "./../Contact/Contact";

export default function Navbar() {
  return (
    <nav className="bg-main p-8 text-white ">
      <div className="container w-[90%] mx-auto">
   <div className="flex justify-between items-center">
         <div>
          <Link className="text-3xl p-3 font-bold" to="/">
            START FRAMEWORK
          </Link>
        </div>
        <div className="flex gap-6">
          <NavLink className=" p-3 font-bold " to="about">
            ABOUT
          </NavLink>
          <NavLink className=" p-3 font-bold" to="portofolio">
            PORTOFOLIO
          </NavLink>
          <NavLink className=" p-3 font-bold" to="contact">
            CONTACT
          </NavLink>
        </div>
   </div>
      </div>
    </nav>

  );
}
