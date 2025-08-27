import React from "react";
import Copyright from './../Copyright/Copyright';

export default function Footer() {
  return (<>
      <div className="bg-main p-12 text-white">
      <div className="container w-[80%] mx-auto">
        <div className="row justify-between">
          <div className="w-full lg:w-1/3 p-12">
            <div className="text-center ">
              <h3 className="text-[28px] mb-2  font-semibold">LOCATION</h3>
              <p className="mb-4">2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>
          </div>

          <div className="w-full lg:w-1/3 p-12">
            <div className="footer-item text-center">
              <h3 className="text-[28px] mb-2 mb- font-semibold">AROUND THE WEB</h3>
              <div className="flex justify-center gap-3">
                <span className="  size-8 cursor-pointer rounded-full border flex justify-center items-center">
                  <i className="fa-brands fa-facebook-f"></i>
                </span>
                <span className=" size-8 cursor-pointer rounded-full border flex justify-center items-center">
                  <i className="fa-brands fa-twitter"></i>
                </span>
                <span className=" size-8 cursor-pointer rounded-full border flex justify-center items-center">
                  <i className="fa-brands fa-linkedin-in"></i>
                </span>
                <span className=" size-8 cursor-pointer rounded-full border flex justify-center items-center">
                  <i className="fa-solid fa-globe"></i>
                </span>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/3 p-12">
            <div className="footer-item text-center">
              <h3 className="text-[28px] mb-2 mb- font-semibold">ABOUT FREELANCER</h3>
              <p>
                Freelance is a free to use, licensed Bootstrap theme created by
                Route
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
        <div className='bg-main-dark p-8'>
        <p className='text-center text-white m-0 p-0'>Copyright © Your Website 2021</p>
    </div>

    
    </>
  );
}
