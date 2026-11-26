import img_portrait from './images/portrait.png';
import img_project_1 from './images/project-1.png';
import img_project_2 from './images/project-2.png';
import img_project_3 from './images/project-3.png';
import img_project_4 from './images/project-4.png';
import React from 'react';
import { Instagram, Twitter, Linkedin, ArrowUpRight, ArrowRight } from 'lucide-react';

const Squiggle = ({ className }: { className?: string }) => (
  <svg className={className} width="20" height="100" viewBox="0 0 20 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 0C10 15 19 20 19 35C19 50 1 60 1 75C1 85 5.5 92.5 10 100" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const LogoWordmark = ({ name }: { name: string }) => (
  <div className="text-lg font-['Playfair_Display'] tracking-widest text-[#868581] opacity-60 mix-blend-multiply">
    {name.toUpperCase()}
  </div>
);

const CircularBadge = ({ percentage, label }: { percentage: string, label: string }) => (
  <div className="flex flex-col items-center gap-4">
    <div className="w-32 h-32 rounded-full border border-[#D5D3CD] flex items-center justify-center relative">
      <div className="absolute inset-2 rounded-full border border-dashed border-[#D5D3CD]/60"></div>
      <span className="font-['Playfair_Display'] text-3xl">{percentage}</span>
    </div>
    <span className="text-[10px] uppercase tracking-[0.2em] text-[#868581] text-center w-24 leading-relaxed">{label}</span>
  </div>
);

const TimelineItem = ({ year, title, place, desc }: { year: string, title: string, place: string, desc: string }) => (
  <div className="flex gap-8 group">
    <div className="text-sm font-['Playfair_Display'] italic text-[#868581] w-24 shrink-0 pt-1">
      {year}
    </div>
    <div className="flex-1 border-b border-[#E5E3DC] pb-8 mb-8 group-last:border-0 group-last:pb-0 group-last:mb-0">
      <h4 className="text-lg font-['Playfair_Display'] mb-1">{title}</h4>
      <div className="text-[10px] uppercase tracking-[0.15em] text-[#868581] mb-3">{place}</div>
      <p className="text-sm leading-relaxed text-[#4A4946] max-w-sm">{desc}</p>
    </div>
  </div>
);

const ProjectCard = ({ img, title, category }: { img: string, title: string, category: string }) => (
  <div className="group cursor-pointer">
    <div className="overflow-hidden rounded-xl bg-[#E2E6DF] aspect-[4/5] mb-4 relative">
      <img src={img} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>
    </div>
    <div className="flex justify-between items-start px-1">
      <div>
        <h4 className="text-lg font-['Playfair_Display'] mb-1 group-hover:italic transition-all">{title}</h4>
        <div className="text-[10px] uppercase tracking-[0.15em] text-[#868581]">{category}</div>
      </div>
      <ArrowUpRight className="text-[#868581] opacity-0 -translate-y-2 translate-x-2 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" size={18} />
    </div>
  </div>
);

export default function EditorialHome() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2F2E2C] font-sans selection:bg-[#E2E6DF] selection:text-[#2F2E2C] overflow-x-hidden relative">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400;1,500&family=Inter:wght@300;400;500&display=swap');
      `}</style>
      
      {/* Background pale sage block in hero corner */}
      <div className="absolute top-0 right-0 w-[45%] h-[850px] bg-[#E2E6DF] rounded-bl-[120px] -z-10" />

      {/* Nav */}
      <nav className="flex items-center justify-between px-12 py-8 max-w-[1600px] mx-auto">
        <div className="flex gap-10 text-[10px] uppercase tracking-[0.2em] font-medium">
          <a href="#works" className="hover:text-[#868581] transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-[1px] after:bg-[#2F2E2C] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform">WORKS</a>
          <a href="#contact" className="hover:text-[#868581] transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-[1px] after:bg-[#2F2E2C] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform">CONTACT</a>
        </div>
        <div className="text-3xl font-['Playfair_Display'] pr-24 flex items-center gap-1 cursor-pointer">
          M<span className="w-1.5 h-1.5 bg-[#868581] rounded-full mx-0.5 mt-2"></span>L
        </div>
        <div className="flex gap-3">
          <a href="#" className="w-9 h-9 rounded-full border border-[#D5D3CD] bg-white/50 backdrop-blur-sm flex items-center justify-center hover:bg-[#2F2E2C] hover:text-[#FDFBF7] hover:border-[#2F2E2C] transition-all duration-300">
            <Instagram size={14} strokeWidth={1.5} />
          </a>
          <a href="#" className="w-9 h-9 rounded-full border border-[#D5D3CD] bg-white/50 backdrop-blur-sm flex items-center justify-center hover:bg-[#2F2E2C] hover:text-[#FDFBF7] hover:border-[#2F2E2C] transition-all duration-300">
            <Twitter size={14} strokeWidth={1.5} />
          </a>
          <a href="#" className="w-9 h-9 rounded-full border border-[#D5D3CD] bg-white/50 backdrop-blur-sm flex items-center justify-center hover:bg-[#2F2E2C] hover:text-[#FDFBF7] hover:border-[#2F2E2C] transition-all duration-300">
            <Linkedin size={14} strokeWidth={1.5} />
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative px-12 pt-8 pb-32 max-w-[1600px] mx-auto flex justify-between items-stretch min-h-[750px]">
        <Squiggle className="absolute left-6 top-1/4 text-[#D5D3CD]" />
        
        {/* Left Column: Bio / Info */}
        <div className="w-[280px] pt-32 flex flex-col gap-14">
          <div className="relative">
            <div className="absolute -left-4 top-1 w-2 h-px bg-[#2F2E2C]"></div>
            <h3 className="text-[9px] uppercase tracking-[0.25em] text-[#868581] mb-5 font-medium">Biography</h3>
            <p className="text-[13px] leading-[1.8] text-[#4A4946]">
              I am Mara Lindqvist, a brand and digital designer based in Copenhagen. I craft timeless, intentional design systems for modern brands that seek clarity and elegance.
            </p>
          </div>
          <div className="relative">
            <div className="absolute -left-4 top-1 w-2 h-px bg-[#2F2E2C]"></div>
            <h3 className="text-[9px] uppercase tracking-[0.25em] text-[#868581] mb-5 font-medium">Services</h3>
            <ul className="text-[13px] leading-[1.8] text-[#4A4946] flex flex-col gap-1">
              <li>Art Direction</li>
              <li>Brand Identity</li>
              <li>Digital Design</li>
              <li>Packaging</li>
            </ul>
          </div>
          <div className="relative">
            <div className="absolute -left-4 top-1 w-2 h-px bg-[#2F2E2C]"></div>
            <h3 className="text-[9px] uppercase tracking-[0.25em] text-[#868581] mb-5 font-medium">Contact</h3>
            <a href="mailto:hello@maralindqvist.com" className="text-[13px] border-b border-[#2F2E2C]/30 pb-1 hover:text-[#868581] hover:border-[#868581] transition-colors">
              hello@maralindqvist.com
            </a>
          </div>
        </div>

        {/* Center: Arched Portrait & Title */}
        <div className="flex-1 flex flex-col items-center justify-start relative z-10 pt-4 -ml-16">
          <h1 className="text-[6.5rem] leading-[1.05] tracking-tight font-['Playfair_Display'] text-center mb-10 relative z-20">
            Brand & Digital <br/>
            <span className="italic font-light text-[#868581]">&</span> <span className="italic">Designer</span>
          </h1>
          <div className="relative p-2.5 rounded-[120px] border border-[#D5D3CD] bg-[#FDFBF7]/80 backdrop-blur-md shadow-sm -mt-20 z-10">
            <div className="w-[380px] h-[520px] rounded-[110px] rounded-b-[110px] overflow-hidden bg-[#E2E6DF] relative group">
              <img src={img_portrait} alt="Mara Lindqvist" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            </div>
            {/* Decorative stamp/badge */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#2F2E2C] rounded-full text-[#FDFBF7] flex items-center justify-center text-center p-3 animate-[spin_20s_linear_infinite]">
              <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                <path id="curve" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent"/>
                <text className="text-[11px] uppercase tracking-[0.2em] fill-current">
                  <textPath href="#curve" startOffset="0%">
                    EST. 2016 • COPENHAGEN • 
                  </textPath>
                </text>
              </svg>
            </div>
          </div>
        </div>

        {/* Right Column: Stats */}
        <div className="w-[200px] pt-40 flex flex-col gap-16 text-right pr-4 relative">
           <Squiggle className="absolute -right-2 top-2/3 text-[#D5D3CD]" />
          <div>
            <div className="text-[3.5rem] leading-none font-['Playfair_Display'] mb-3">08</div>
            <div className="text-[9px] uppercase tracking-[0.25em] text-[#868581] font-medium">Years Experience</div>
          </div>
          <div>
            <div className="text-[3.5rem] leading-none font-['Playfair_Display'] mb-3">100<span className="text-3xl font-sans font-light italic text-[#868581]">%</span></div>
            <div className="text-[9px] uppercase tracking-[0.25em] text-[#868581] font-medium">Client Satisfaction</div>
          </div>
          <div>
            <div className="text-[3.5rem] leading-none font-['Playfair_Display'] mb-3">42</div>
            <div className="text-[9px] uppercase tracking-[0.25em] text-[#868581] font-medium">Global Clients</div>
          </div>
          <div>
            <div className="text-[3.5rem] leading-none font-['Playfair_Display'] mb-3">150<span className="text-3xl font-sans font-light italic text-[#868581]">+</span></div>
            <div className="text-[9px] uppercase tracking-[0.25em] text-[#868581] font-medium">Projects Done</div>
          </div>
        </div>
      </section>

      {/* Client Logo Strip */}
      <section className="border-y border-[#E5E3DC] py-12 bg-white/40">
        <div className="max-w-[1400px] mx-auto px-12 flex justify-between items-center opacity-70 grayscale">
          <LogoWordmark name="Kinfolk" />
          <LogoWordmark name="Cereal" />
          <LogoWordmark name="Acne Studios" />
          <LogoWordmark name="Aesop" />
          <LogoWordmark name="Hay" />
        </div>
      </section>

      {/* Advantage & Experience section */}
      <section className="py-32 px-12 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-12 gap-16">
          
          {/* Left: My Advantage */}
          <div className="col-span-5 pr-8">
            <h2 className="text-[10px] uppercase tracking-[0.25em] text-[#868581] mb-12 flex items-center gap-4">
              <span className="w-8 h-px bg-[#868581]"></span>
              My Advantage
            </h2>
            <h3 className="text-4xl font-['Playfair_Display'] leading-tight mb-16">
              Expertise built on <br/><span className="italic text-[#868581]">precision</span> & empathy.
            </h3>
            
            <div className="grid grid-cols-2 gap-y-12">
              <CircularBadge percentage="95%" label="Visual Design" />
              <CircularBadge percentage="88%" label="Brand Strategy" />
              <CircularBadge percentage="92%" label="Art Direction" />
              <CircularBadge percentage="100%" label="Detail Focus" />
            </div>
          </div>

          {/* Right: Education & Experience */}
          <div className="col-span-7 pl-8 border-l border-[#E5E3DC]">
            <div className="mb-20">
              <h2 className="text-[10px] uppercase tracking-[0.25em] text-[#868581] mb-12 flex items-center gap-4">
                <span className="w-8 h-px bg-[#868581]"></span>
                Experience
              </h2>
              <div className="flex flex-col">
                <TimelineItem 
                  year="2020 - Now"
                  title="Independent Art Director"
                  place="Copenhagen, DK"
                  desc="Leading brand identity and digital design projects for lifestyle, fashion, and culture brands globally."
                />
                <TimelineItem 
                  year="2017 - 2020"
                  title="Senior Designer"
                  place="Studio Nørregaard"
                  desc="Spearheaded digital campaigns and editorial designs for premium Scandinavian cosmetic and furniture brands."
                />
                <TimelineItem 
                  year="2016 - 2017"
                  title="Junior Designer"
                  place="Kinfolk Magazine"
                  desc="Assisted in layout design, typography selection, and photo editing for quarterly print publications."
                />
              </div>
            </div>

            <div>
              <h2 className="text-[10px] uppercase tracking-[0.25em] text-[#868581] mb-12 flex items-center gap-4">
                <span className="w-8 h-px bg-[#868581]"></span>
                Education
              </h2>
              <div className="flex flex-col">
                <TimelineItem 
                  year="2012 - 2016"
                  title="BFA in Graphic Design"
                  place="The Royal Danish Academy"
                  desc="Specialized in typography, editorial design, and brand systems. Graduated with honors."
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Latest Works Grid */}
      <section id="works" className="py-24 px-12 max-w-[1600px] mx-auto bg-[#F9F8F5] rounded-[60px] my-12">
        <div className="flex justify-between items-end mb-16 px-8">
          <div>
             <h2 className="text-[10px] uppercase tracking-[0.25em] text-[#868581] mb-6 flex items-center gap-4">
                <span className="w-8 h-px bg-[#868581]"></span>
                Portfolio
              </h2>
            <h3 className="text-5xl font-['Playfair_Display']">My Latest <span className="italic text-[#868581]">Works</span></h3>
          </div>
          <a href="#" className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-medium border-b border-[#2F2E2C] pb-1 hover:text-[#868581] hover:border-[#868581] transition-all">
            View All Projects <ArrowRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-12 px-8">
          <div className="mt-16">
            <ProjectCard 
              img={img_project_1}
              title="Aura Botanica"
              category="Brand Identity"
            />
          </div>
          <div className="mb-16">
            <ProjectCard 
              img={img_project_2}
              title="Maison Object"
              category="Digital Design"
            />
          </div>
          <div className="mt-16">
            <ProjectCard 
              img={img_project_3}
              title="Vanguard Gallery"
              category="Art Direction"
            />
          </div>
          <div className="mb-16">
            <ProjectCard 
              img={img_project_4}
              title="Lumière Skincare"
              category="Packaging"
            />
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer id="contact" className="py-32 px-12 max-w-[1400px] mx-auto text-center relative">
        <Squiggle className="absolute left-1/4 top-1/2 text-[#D5D3CD] rotate-90 opacity-50" />
        <h2 className="text-[8rem] leading-none font-['Playfair_Display'] tracking-tight mb-8">
          Let's work <br/><span className="italic text-[#868581]">together.</span>
        </h2>
        <a href="mailto:hello@maralindqvist.com" className="inline-block mt-8 text-lg border-b-2 border-[#2F2E2C] pb-1 hover:text-[#868581] hover:border-[#868581] transition-colors">
          hello@maralindqvist.com
        </a>
        
        <div className="mt-32 pt-8 border-t border-[#E5E3DC] flex justify-between items-center text-[10px] uppercase tracking-[0.2em] text-[#868581]">
          <p>© 2024 Mara Lindqvist.</p>
          <p>Designed with intention.</p>
        </div>
      </footer>

    </div>
  );
}
