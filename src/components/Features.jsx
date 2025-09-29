import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Features = () => {
  const { selectedFeature, setSelectedFeature } = useContext(AppContext);
  return (
    <main className="w-[80%] mx-auto">
      <h2 className="text-center text-3xl font-medium text-[hsl(229,31%,21%)]">
        Features
      </h2>
      <p className="text-center text-sm sm:text-lg text-[hsl(231,8%,43%)] my-5 sm:w-[85%] lg:w-[50%] sm:mx-auto">
        Our aim is to make it quick and easy for you to access your favourite
        websites. Your bookmarks sync between your devices so you can access
        them on the go.
      </p>
      <div className="bg-[hsl(231,57%,91%)] h-[1px] w-full"></div>
      <section className="flex flex-col sm:flex-row sm:justify-center gap-3 lg:gap-30 my-3">
        <div>
          <p
            onClick={() => {
              setSelectedFeature("feature1");
            }}
            className="text-center p-3 cursor-pointer hover:text-red-500"
          >
            Simple Bookmarking
          </p>
          <div className={`bg-[hsl(231,57%,91%)] h-[1px] w-full ${selectedFeature === "feature1" && "border-b-2 border-b-red-500"}`}></div>
        </div>
        <div>
          <p
            onClick={() => {
              setSelectedFeature("feature2");
            }}
            className="text-center p-3 cursor-pointer hover:text-red-500"
          >
            Speedy Searching
          </p>
          <div className={`bg-[hsl(231,57%,91%)] h-[1px] w-full ${selectedFeature === "feature2" && "border-b-2 border-b-red-500"}`}></div>
        </div>
        <div>
          <p
            onClick={() => {
              setSelectedFeature("feature3");
            }}
            className="text-center p-3 cursor-pointer hover:text-red-500"
          >
            Easy Sharing
          </p>
          <div className={`bg-[hsl(231,57%,91%)] h-[1px] w-full ${selectedFeature === "feature3" && "border-b-2 border-b-red-500"}`}></div>
        </div>
      </section>
    </main>
  );
};

export default Features;
