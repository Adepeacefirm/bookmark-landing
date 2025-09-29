import React from "react";
import { assets } from "../assets/assets";

const Download = () => {
  return (
    <section className="w-[80%] mx-auto lg:my-30">
      <h2 className="text-3xl sm:text-4xl text-center font-medium text-[hsl(229,31%,21%)]">
        Download the extension
      </h2>
      <p className="text-center text-sm sm:text-lg text-[hsl(229,31%,21%)] px-2 my-5 sm:w-[87%] sm:mx-auto">
        We’ve got more browsers in the pipeline. Please do let us know if you’ve
        got a favourite you’d like us to prioritize.
      </p>
      <div className="flex flex-col sm:flex-row gap-10 my-10 sm:my-15">
        <div className="text-center">
          <div>
            <img
              className="w-[20%] mx-auto"
              src={assets.logo_chrome}
              alt="chrome icon"
            />
            <p className="mt-5 mb-3 font-medium sm:text-lg">Add to Chrome</p>
            <p className="text-xs">Minimum version 62</p>
          </div>
          <img className="my-5" src={assets.bg_dots} alt="background dots" />
          <button className="bg-[hsl(231,69%,60%)] hover:bg-transparent hover:outline hover:outline-[hsl(231,69%,60%)] hover:text-[hsl(231,69%,60%)] cursor-pointer py-2 px-3 text-white text-sm rounded-md block mx-auto my-5">
            Add & Install Extension
          </button>
        </div>
        <div className="text-center lg:mt-10">
          <div>
            <img
              className="w-[20%] mx-auto"
              src={assets.logo_firefox}
              alt="chrome icon"
            />
            <p className="mt-5 mb-3 font-medium sm:text-lg">Add to Firefox</p>
            <p className="text-xs">Minimum version 55</p>
          </div>
          <img className="my-5" src={assets.bg_dots} alt="background dots" />
          <button className="bg-[hsl(231,69%,60%)] hover:bg-transparent hover:outline hover:outline-[hsl(231,69%,60%)] hover:text-[hsl(231,69%,60%)] cursor-pointer py-2 px-3 text-white text-sm rounded-md block mx-auto my-5">
            Add & Install Extension
          </button>
        </div>
        <div className="text-center lg:mt-20">
          <div>
            <img
              className="w-[20%] mx-auto"
              src={assets.logo_opera}
              alt="chrome icon"
            />
            <p className="mt-5 mb-3 font-medium sm:text-lg">Add to Opera</p>
            <p className="text-xs">Minimum version 46</p>
          </div>
          <img className="my-5" src={assets.bg_dots} alt="background dots" />
          <button className="bg-[hsl(231,69%,60%)] hover:bg-transparent hover:outline hover:outline-[hsl(231,69%,60%)] hover:text-[hsl(231,69%,60%)] cursor-pointer py-2 px-3 text-white text-sm rounded-md block mx-auto my-5">
            Add & Install Extension
          </button>
        </div>
      </div>
    </section>
  );
};

export default Download;
