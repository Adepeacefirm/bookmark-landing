import React from "react";
import { assets } from "../assets/assets";

const EasySharing = () => {
  return (
    <section className="mt-30 sm:mt-30 mb-10 sm:mb-15 flex flex-col lg:flex-row gap-10 sm:gap-15 lg:w-[92%] lg:mr-auto">
      <div className="relative lg:w-[50%]">
        <div className="bg-[hsl(231,67%,59%)] w-[80%] sm:w-[70%] lg:w-[80%] h-44 sm:h-72 mr-auto rounded-r-full"></div>
        <img
          className="w-[75%] sm:w-[53%] lg:w-[62%] absolute -top-18 lg:-top-10 left-10 sm:left-45"
          src={assets.features_tab_3}
          alt="intelligent search"
        />
      </div>
      <div className="w-[80%] lg:w-[50%] mx-auto">
        <h2 className="text-center text-3xl sm:text-4xl font-medium lg:text-start lg:pl-10">
          Share your bookmarks
        </h2>
        <p className="text-center my-5 text-[hsl(229,31%,21%)] text-sm sm:text-lg sm:w-[75%] sm:px-0 sm:mx-auto lg:text-base lg:text-start lg:w-[85%] lg:px-0 lg:pr-20">
          Easily share your bookmarks and collections with others. Create a
          shareable link that you can send at the click of a button.
        </p>
        <button className="bg-[hsl(231,69%,60%)] py-2 px-4 text-white text-sm rounded-md block mx-auto sm:text-lg lg:mx-0 lg:ml-11 cursor-pointer">
          More Info
        </button>
      </div>
    </section>
  );
};

export default EasySharing;
