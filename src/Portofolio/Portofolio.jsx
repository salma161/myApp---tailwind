import React, { useState } from "react";
import house from "../assets/images/port1.png";
import cake from "../assets/images/port2.png";
import circus from "../assets/images/port3.png";

let images = [house, cake, circus, house, cake, circus];

export default function Portofolio() {
  const [modal, setModal] = useState(false);
  const [currentImg, setCurrentImg] = useState(null);

  function closeImage(e) {
    if (e.target.tagName !== "IMG") {
      setModal(false);
    }
  }

  return (
    <div className="p-12">
      <div className="container w-[80%] mx-auto">
        <div className="d-flex justify-content-center align-items-center mb-3">
          <div>
            <h2 className="font-bold text-[40px] text-center text-main">
              PORTOFOLIO COMPONENT
            </h2>
            <div className="flex items-center justify-center mb-8 text-main">
              <div className="border-1 border-main bg-main mx-2 w-20 h-1"></div>
              <i className="fa-solid fa-star mx-2"></i>
              <div className="border-1 border-main bg-main mx-2 w-20 h-1 "></div>
            </div>
          </div>
        </div>

        <div className="row gap-5 justify-around">
          {images.map((item, index) => (
            <div key={index} className="w-full lg:w-[32%]">
              <div
                onClick={() => {
                  setModal(true), setCurrentImg(item);
                }}
                className="port-item relative"
              >
                <img src={item} alt="house picture" className="rounded-2xl" />
                <div className="port-item-layer absolute inset-0 rounded-2xl flex justify-center items-center">
                  <i className="fa-solid fa-plus text-white"></i>
                </div>
              </div>
            </div>
          ))}
        </div>

        {modal ? (
          <div
            onClick={(e) => closeImage(e)}
            className="modal position-fixed d-flex justify-content-center align-items-center top-0 bottom-0 end-0 start-0 text-bg-info bg-opacity-25"
          >
            <img src={currentImg} alt="" />
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}
