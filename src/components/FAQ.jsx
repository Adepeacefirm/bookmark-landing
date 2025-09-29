import React, { useState } from "react";
import { assets } from "../assets/assets";

const FAQ = () => {
  const faqData = [
    {
      question: "What is Bookmark?",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce tincidunt justo eget ultricies fringilla. Phasellus blandit ipsum quis quam ornare mattis.",
    },
    {
      question: "How can I request a new browser?",
      answer:
        "Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet. Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdie tVivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet.",
    },
    {
      question: "Is there a mobile app?",
      answer:
        "Sed consectetur quam id neque fermentum accumsan. Praesent luctus vestibulum dolor, ut condimentum urna vulputate eget. Cras in ligula quis est pharetra mattis sit amet pharetra purus. Sed sollicitudin ex et ultricies bibendum.",
    },
    {
      question: "What about other Chromium browsers?",
      answer:
        "Integer condimentum ipsum id imperdiet finibus. Vivamus in placerat mi, at euismod dui. Aliquam vitae neque eget nisl gravida pellentesque non ut velit.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);
  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  return (
    <section className="w-[80%] lg:w-[50%] mx-auto">
      <h2 className="text-center text-3xl text-[hsl(229,31%,21%)] my-3 font-medium">
        Frequently Asked Questions
      </h2>
      <p className="text-sm sm:text-lg sm:w-[82%] sm:mx-auto text-center text-[hsl(229,31%,21%)] mt-2 sm:mt-5 mb-7 sm:mb-10">
        Here are some of our FAQs. If you have any other questions you’d like
        answered please feel free to email us.
      </p>

      <div className="sm:w-[90%] sm:mx-auto">
        {faqData.map((item, index) => {
          return (
            <div
              key={index}
              className="my-2 py-3 border-b-1 border-[hsl(229,31%,85%)]"
            >
              <button
                onClick={() => {
                  toggle(index);
                }}
                className="flex justify-between items-center w-full"
              >
                <span className="w-full text-start text-sm sm:text-lg font-medium lg:font-normal hover:text-red-500 cursor-pointer">
                  {item.question}
                </span>
                <span>
                  {activeIndex === index ? (
                    <img
                      className="rotate-180 ml-auto"
                      src={assets.icon_arrow}
                      alt="icon open"
                    />
                  ) : (
                    <img
                      className="ml-auto"
                      src={assets.icon_arrow}
                      alt="icon close"
                    />
                  )}
                </span>
              </button>
              <div className="my-3 text-sm sm:text-lg text-[hsl(229,31%,21%)] leading-7">
                {activeIndex === index && item.answer}
              </div>
            </div>
          );
        })}
      </div>
      <button className="bg-[hsl(231,69%,60%)] py-2 px-4 my-15 sm:mb-30 text-white text-sm sm:text-lg rounded-md block mx-auto cursor-pointer">
        More Info
      </button>
    </section>
  );
};

export default FAQ;
