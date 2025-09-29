import React, { useState } from "react";
import { assets } from "../assets/assets";

const Stay = () => {
  const [emailError, setEmailError] = useState(false);
  return (
    <section className="bg-[hsl(231,69%,60%)] text-center px-6 py-10">
      <p className="text-white text-xs tracking-[5px]">
        35,000+ ALREADY JOINED
      </p>
      <p className="text-3xl text-white mt-3 mb-7 sm:w-[60%] lg:w-[35%] sm:mx-auto">
        Stay up-to-date with what we’re doing
      </p>
      <div className="flex flex-col sm:flex-row gap-3 items-center lg:w-[50%] lg:mx-auto">
        <div className="w-[90%] sm:w-[50%] sm:ml-auto text-sm p-4 bg-white rounded-md flex justify-between">
          <input placeholder="Enter your email address" type="text" />
          {emailError && <img src={assets.icon_error} alt="icon error" />}
        </div>
        <button className="bg-[hsl(0,94%,66%)] rounded-md block mx-auto text-white text-sm w-[90%] sm:w-[20%] sm:mx-0 sm:mr-auto p-4 cursor-pointer hover:bg-white hover:outline-2 hover:outline-red-500 hover:text-red-500">
          Contact Us
        </button>
      </div>
    </section>
  );
};

export default Stay;
