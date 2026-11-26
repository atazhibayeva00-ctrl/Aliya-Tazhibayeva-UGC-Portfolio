import './fonts.css';
import asset0 from "./assets/lp-30-hero.png";

import React from 'react';

export default function MaraStudio() {
  return (
    <div className="w-full h-full overflow-hidden bg-[#FAF9F6] text-[#2c2c2a] flex flex-col font-['Inter'] relative selection:bg-[#dfdfda]">
      {/* Navigation */}
      <header className="flex justify-between items-start px-16 pt-12 pb-6 z-10 absolute top-0 w-full">
        <div className="flex flex-col gap-2">
          <div className="text-[10px] uppercase tracking-[0.25em] font-medium text-[#111]">Mara Lindqvist</div>
          <div className="text-[9px] uppercase tracking-[0.2em] text-[#888]">Landscape Photographer</div>
        </div>
        <nav className="flex gap-10 text-[10px] uppercase tracking-[0.25em] font-medium mt-1">
          <a href="#" className="text-[#111] hover:text-[#888] transition-colors pb-1 border-b border-[#111]">Work</a>
          <a href="#" className="text-[#888] hover:text-[#111] transition-colors pb-1 border-b border-transparent">Series</a>
          <a href="#" className="text-[#888] hover:text-[#111] transition-colors pb-1 border-b border-transparent">About</a>
          <a href="#" className="text-[#888] hover:text-[#111] transition-colors pb-1 border-b border-transparent">Contact</a>
        </nav>
      </header>

      {/* Main Content */}
      <div className="px-16 pt-[160px] pb-[60px] flex flex-col justify-between flex-1 relative z-0">
        
        {/* Title and Intro */}
        <div className="flex justify-between items-end relative z-10">
          <h1 className="font-['Playfair_Display'] text-[150px] leading-[0.85] tracking-[-0.03em] font-normal text-[#1a1a18]">
            Northern<br/>
            <span className="font-light text-[#7a7a72] inline-block ml-8">Silence</span>
          </h1>
          <div className="max-w-[300px] mb-4 flex flex-col gap-6">
            <p className="text-[13px] leading-[1.8] text-[#555] font-light">
              Exploring the delicate balance between vast emptiness and the quiet details of the Nordic landscapes. A collection of moments suspended in time.
            </p>
            <a href="#" className="text-[10px] uppercase tracking-[0.2em] font-medium border-b border-[#ccc] pb-1 w-max hover:border-[#111] transition-colors">
              Explore the series
            </a>
          </div>
        </div>
        
        {/* Hero Image */}
        <div className="w-full h-[460px] relative mt-16 overflow-hidden bg-[#e0e0db]">
          <img 
            src={asset0} 
            alt="Moody landscape coastline" 
            className="w-full h-full object-cover opacity-95 transition-opacity duration-1000"
          />
          
          {/* Index details overlaid on image */}
          <div className="absolute right-0 bottom-0 bg-[#FAF9F6] pl-10 pr-12 py-8 flex gap-16 shadow-[-10px_-10px_30px_rgba(0,0,0,0.03)]">
            <div className="flex flex-col gap-2">
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#999]">Location</span>
              <span className="text-[11px] font-medium tracking-[0.05em] text-[#111]">Lofoten, Norway</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#999]">Series</span>
              <span className="text-[11px] font-medium tracking-[0.05em] text-[#111]">04 — Winter</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#999]">Format</span>
              <span className="text-[11px] font-medium tracking-[0.05em] text-[#111]">Medium Format Film</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
