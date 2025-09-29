import React from "react";
import { assets } from "../assets/assets";

const SimpleBookmarking = () => {
  return (
    <section className="mt-23 sm:mt-30 mb-10 sm:mb-15 flex flex-col lg:flex-row gap-10 sm:gap-15 lg:w-[92%] lg:mr-auto">
      <div className="relative lg:w-[50%]">
        <div className="bg-[hsl(231,67%,59%)] w-[80%] sm:w-[70%] h-44 sm:h-72 mr-auto rounded-r-full"></div>
        <img
          className="w-[85%] sm:w-[60%] lg:w-[70%] absolute -top-17 lg:-top-13 left-5 sm:left-50"
          src={assets.features_tab_1}
          alt="hero image"
        />
      </div>
      <div className="w-[80%] lg:w-[50%] mx-auto">
        <h2 className="text-center text-3xl sm:text-4xl font-medium px-10 lg:text-3xl lg:text-start">
          Bookmark in one click
        </h2>
        <p className="text-center my-5 text-[hsl(229,31%,21%)] text-sm sm:text-lg px-2 sm:w-[70%] sm:px-0 sm:mx-auto lg:text-base lg:text-start lg:w-[85%] lg:px-0 lg:pr-20">
          Organize your bookmarks however you like. Our simple drag-and-drop
          interface gives you complete control over how you manage your
          favourite sites.
        </p>
        <button className="bg-[hsl(231,69%,60%)] py-2 px-3 text-white text-sm sm:text-lg rounded-md block mx-auto lg:mx-0 lg:ml-11 cursor-pointer">
          More Info
        </button>
      </div>
    </section>
  );
};

export default SimpleBookmarking;
