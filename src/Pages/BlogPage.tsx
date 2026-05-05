import React from "react";

const imgFrame18 = "http://localhost:3845/assets/264ae50c597aef89a0c4eff3aa6d5fa1503db174.png";
const imgFrame19 = "http://localhost:3845/assets/d9d3bfb72c85f87bb6b9bcec90934113b263bf3f.png";
const imgFrame20 = "http://localhost:3845/assets/30d4a462ea7b6e1428ffcb7ed5d646ca522e5a23.png";
const imgPalmuiLogo = "http://localhost:3845/assets/f0a4e40ceeff9f47defdfb4461b4999a8a6bdb77.svg";
const imgArrowRight = "http://localhost:3845/assets/4749330d90251d15e1b0b91b03134dd416fa008c.svg";

export default function BlogPage() {
  return (
    <div className="bg-white relative w-full min-h-screen">
      {/* Trending Posts */}
      <div className="absolute bg-[#0f172a] top-20 w-full h-[933px]">
        <div className="absolute bg-[#121212] rounded-2xl w-[1344px] h-[714px] left-12 top-32">
          <div className="absolute w-[175.917px] h-[58px] left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <img src={imgFrame18} alt="Placeholder" className="w-full h-full" />
          </div>
        </div>
        <div className="absolute left-20 top-[654px]">
          <div className="bg-[#1380ef] text-white px-2 py-1 rounded-full text-xs">Company</div>
          <h2 className="text-white text-xl mt-2">Meet the Team Behind Our Product Vision</h2>
          <p className="text-[#d9d9d9] text-md mt-2">
            Go behind the scenes and learn how our team works together to ship great software.
          </p>
          <div className="flex items-center gap-2 mt-2">
            <img src={imgFrame20} alt="Author" className="w-5 h-5 rounded-full" />
            <p className="text-white text-sm">Zara Mehra</p>
            <div className="bg-[#1380ef] w-1 h-1 rounded-full"></div>
            <p className="text-white text-sm">23rd Feb, 2025</p>
            <div className="bg-[#1380ef] w-1 h-1 rounded-full"></div>
            <p className="text-white text-sm">8 min read</p>
          </div>
        </div>
      </div>

      {/* Blog Index */}
      <div className="absolute bg-[#0f172a] top-[1013px] w-full px-28 py-28">
        <div className="flex gap-10">
          <div className="bg-[#121212] rounded-2xl w-full h-[230px]">
            <div className="absolute bg-[#e2e2e2] text-black px-3 py-1 rounded-full top-6 left-6 text-sm">Featured</div>
          </div>
          <div className="bg-[#121212] rounded-2xl w-full h-[230px]"></div>
          <div className="bg-[#121212] rounded-2xl w-full h-[230px]"></div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bg-[#0f172a] bottom-0 w-full py-12 flex flex-col items-center">
        <img src={imgPalmuiLogo} alt="Palm UI Logo" className="h-8" />
        <div className="w-full h-px bg-[#d9d9d9] my-6"></div>
        <div className="flex items-center gap-4 text-[#d9d9d9] text-xs">
          <p>© 2099 Palm UI</p>
          <div className="w-1 h-1 bg-[#d9d9d9] rounded-full"></div>
          <p>Terms</p>
          <div className="w-1 h-1 bg-[#d9d9d9] rounded-full"></div>
          <p>Privacy</p>
        </div>
      </div>
    </div>
  );
}