"use client";

import { Navbar } from '@/app/components/Navbar';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Terminal, Gamepad2, Users, Mail, Hexagon, Code2, Cpu, Building, User, Package, Box, Mountain, Globe } from 'lucide-react';
import { useRef } from 'react';

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <main ref={containerRef} className="relative min-h-screen bg-white dark:bg-metro-950 text-metro-950 dark:text-white selection:bg-metro-500 selection:text-black overflow-hidden bg-noise">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative h-screen flex flex-col justify-center px-6 md:px-16 pt-20 overflow-hidden">
        {/* Abstract background grid */}
        <div className="absolute inset-0 z-0 opacity-10 dark:opacity-5 pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(to right, #8aa4ba 1px, transparent 1px), linear-gradient(to bottom, #8aa4ba 1px, transparent 1px)', backgroundSize: '4rem 4rem' }}
        />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 max-w-7xl mx-auto w-full"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="h-[2px] w-12 bg-metro-500"></span>
            <span className="font-mono text-sm tracking-[0.3em] font-bold text-metro-500 uppercase">System Initialized</span>
          </div>

          <h1 className="font-display text-6xl md:text-8xl lg:text-[10rem] font-black leading-[0.85] tracking-tighter uppercase mb-8 mix-blend-difference">
            WE CRAFT <br />
            <span className="text-transparent border-text-dark dark:border-text-light relative inline-block">
              DIGITAL
              {/* Glitch sub-layer */}
              <motion.span
                animate={{ x: [-2, 2, -1, 0], y: [1, -1, 2, 0] }}
                transition={{ duration: 0.2, repeat: Infinity, repeatType: 'mirror', repeatDelay: 3 }}
                className="absolute inset-0 text-metro-500 opacity-50 mix-blend-screen"
                style={{ WebkitTextStroke: '0px' }}
              >
                DIGITAL
              </motion.span>
            </span> <br />
            REALITIES
          </h1>

          <p className="font-mono max-w-xl text-sm md:text-base text-metro-600 dark:text-metro-400 mb-12 leading-relaxed">
            Metromaniac is an independent game development studio dedicated to building hyper-stylized, mechanically rich experiences for the next generation of players.
          </p>

          <div className="flex flex-wrap gap-6">
            <a href="#games" className="group relative px-8 py-4 bg-metro-950 dark:bg-white text-white dark:text-metro-950 font-mono font-bold tracking-widest text-xs uppercase overflow-hidden inline-flex items-center gap-3">
              <span className="relative z-10">Explore_Projects</span>
              <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-metro-500 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out"></div>
            </a>
            <a href="#contact" className="px-8 py-4 border-2 border-metro-950 dark:border-metro-800 text-metro-950 dark:text-white font-mono font-bold tracking-widest text-xs uppercase hover:bg-metro-100 dark:hover:bg-metro-900 transition-colors inline-flex items-center">
              Transmission
            </a>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
        >
          <span className="font-mono text-[10px] tracking-widest rotate-90 mb-4">SCROLL</span>
          <div className="w-[1px] h-16 bg-metro-950 dark:bg-white"></div>
        </motion.div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section id="services" className="relative py-32 px-6 md:px-16 border-t border-metro-200 dark:border-metro-800">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="Our Services" subtitle="Level up your projects with our development services" className="items-center text-center mb-16" />

          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-4 gap-4">
            {/* Game Development */}
            <div className="md:col-span-2 md:row-span-2 relative group rounded-2xl overflow-hidden border border-metro-200 dark:border-metro-700 bg-metro-100 dark:bg-metro-800 min-h-[300px] flex items-end p-8">
              <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2940&auto=format&fit=crop" alt="Game Development" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500 mix-blend-overlay" />
              <div className="absolute inset-0 bg-gradient-to-t from-metro-950 via-metro-900/40 to-transparent"></div>
              <div className="relative z-10 w-full flex flex-col justify-end">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-metro-800/80 backdrop-blur-md border border-metro-600/50">
                    <Gamepad2 size={24} className="text-white" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white">Game Development</h3>
                </div>
                <p className="font-mono text-sm text-metro-100 max-w-md">Epic gaming experiences with next-gen technology and immersive gameplay mechanics that captivate players worldwide</p>
              </div>
            </div>

            {/* Architecture Visualization */}
            <div className="md:col-span-2 md:row-span-1 relative group rounded-2xl overflow-hidden border border-metro-200 dark:border-metro-700 bg-metro-100 dark:bg-metro-800 min-h-[200px] flex items-end p-6">
              <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop" alt="Architecture Visualization" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500 mix-blend-overlay" />
              <div className="absolute inset-0 bg-gradient-to-t from-metro-950 via-metro-900/40 to-transparent"></div>
              <div className="relative z-10 w-full flex flex-col justify-end">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-metro-800/80 backdrop-blur-md border border-metro-600/50">
                    <Building size={20} className="text-white" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-white">Architecture Visualization</h3>
                </div>
                <p className="font-mono text-xs text-metro-100 max-w-sm">Stunning 3D architectural renders and virtual walkthroughs for modern buildings</p>
              </div>
            </div>

            {/* Character Designs */}
            <div className="md:col-span-2 md:row-span-2 relative group rounded-2xl overflow-hidden border border-metro-200 dark:border-metro-700 bg-metro-100 dark:bg-metro-800 min-h-[300px] flex items-end p-8">
              <img src="https://images.unsplash.com/photo-1545558014-8692077e9b5c?q=80&w=2070&auto=format&fit=crop" alt="Character Designs" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500 mix-blend-overlay" />
              <div className="absolute inset-0 bg-gradient-to-t from-metro-950 via-metro-900/40 to-transparent"></div>
              <div className="relative z-10 w-full flex flex-col justify-end">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-metro-800/80 backdrop-blur-md border border-metro-600/50">
                    <User size={24} className="text-white" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white">Character Designs</h3>
                </div>
                <p className="font-mono text-sm text-metro-100 max-w-sm">Legendary characters with unique personalities and epic backstories for games and media</p>
              </div>
            </div>

            {/* Product Visualization */}
            <div className="md:col-span-1 md:row-span-1 relative group rounded-2xl overflow-hidden border border-metro-200 dark:border-metro-700 bg-metro-100 dark:bg-metro-800 min-h-[200px] flex items-end p-6">
              <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop" alt="Product Visualization" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500 mix-blend-overlay" />
              <div className="absolute inset-0 bg-gradient-to-t from-metro-950 via-metro-900/40 to-transparent"></div>
              <div className="relative z-10 w-full flex flex-col justify-end">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-metro-800/80 backdrop-blur-md border border-metro-600/50">
                    <Package size={20} className="text-white" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white leading-tight">Product Visualization</h3>
                </div>
                <p className="font-mono text-[10px] text-metro-100">Photorealistic renders that bring products to life with stunning detail</p>
              </div>
            </div>

            {/* Small Asset Box */}
            <div className="md:col-span-1 md:row-span-1 relative group rounded-2xl overflow-hidden border border-metro-200 dark:border-metro-700 bg-metro-100 dark:bg-metro-800 min-h-[200px] flex items-center justify-center p-6">
              <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" alt="Asset Creation" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500 mix-blend-overlay" />
              <div className="absolute inset-0 bg-gradient-to-t from-metro-950 to-transparent opacity-80"></div>
              <div className="relative z-10 w-12 h-12 flex items-center justify-center rounded-xl bg-metro-800/80 backdrop-blur-md border border-metro-600/50 group-hover:scale-110 transition-transform">
                <Box size={24} className="text-white" />
              </div>
            </div>

            {/* Environment Designs */}
            <div className="md:col-span-2 md:row-span-1 relative group rounded-2xl overflow-hidden border border-metro-200 dark:border-metro-700 bg-metro-100 dark:bg-metro-800 min-h-[200px] flex items-end p-6">
              <img src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=2165&auto=format&fit=crop" alt="Environment Designs" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500 mix-blend-overlay" />
              <div className="absolute inset-0 bg-gradient-to-t from-metro-950 via-metro-900/40 to-transparent"></div>
              <div className="relative z-10 w-full flex flex-col justify-end">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-metro-800/80 backdrop-blur-md border border-metro-600/50">
                    <Mountain size={20} className="text-white" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-white">Environment Designs</h3>
                </div>
                <p className="font-mono text-xs text-metro-100 max-w-sm">Breathtaking worlds and immersive environments that tell compelling stories</p>
              </div>
            </div>

            {/* Web Development */}
            <div className="md:col-span-2 md:row-span-1 relative group rounded-2xl overflow-hidden border border-metro-200 dark:border-metro-700 bg-metro-100 dark:bg-metro-800 min-h-[200px] flex items-end p-6">
              <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop" alt="Web Development" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500 mix-blend-overlay" />
              <div className="absolute inset-0 bg-gradient-to-t from-metro-950 via-metro-900/40 to-transparent"></div>
              <div className="relative z-10 w-full flex flex-col justify-end">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-metro-800/80 backdrop-blur-md border border-metro-600/50">
                    <Globe size={20} className="text-white" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-white">Web Development</h3>
                </div>
                <p className="font-mono text-xs text-metro-100 max-w-sm">Cutting-edge web solutions with gaming-grade performance and modern design principles</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- PROJECTS / GAMES SECTION --- */}
      <section id="games" className="relative py-32 px-6 md:px-16 border-t border-metro-200 dark:border-metro-800 bg-metro-50 dark:bg-metro-950">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="01. Projects" subtitle="Active Directives" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
            <ProjectCard
              title="NEON DRIFTER"
              category="CYBER-RACING / Q3 2026"
              desc="High-speed anti-gravity racing with deep customization and split-second momentum mechanics."
              color="#7c3aed"
              imgPlaceholder="ND"
            />
            <ProjectCard
              title="VOID BOUND"
              category="ROGUELIKE / EARLY ACCESS"
              desc="Tactical deck-building meets fast-paced action in an ever-shifting cosmic anomaly."
              color="#ff3366"
              imgPlaceholder="VB"
            />
          </div>
        </div>
      </section>

      {/* --- STUDIO SECTION --- */}
      <section id="studio" className="relative py-32 px-6 md:px-16 border-t border-metro-200 dark:border-metro-800">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1 w-full lg:w-1/2">
            <SectionHeader title="02. Studio" subtitle="Our Core Loop" />
            <h2 className="font-display text-3xl md:text-5xl font-bold uppercase leading-tight mt-8 mb-6">
              Engineering <span className="text-metro-500">Fun</span> Before Everything Else.
            </h2>
            <p className="font-mono text-metro-600 dark:text-metro-400 mb-8 leading-relaxed">
              We are a collective of designers, programmers, and artists who grew up on the bleeding edge of arcade and console eras. We build games that respect the player's time and demand their skill.
            </p>

            <div className="grid grid-cols-2 gap-6 font-mono text-sm">
              {[
                { icon: <Terminal size={20} />, text: "Custom Tech" },
                { icon: <Gamepad2 size={20} />, text: "Gameplay First" },
                { icon: <Code2 size={20} />, text: "No Crunch" },
                { icon: <Cpu size={20} />, text: "Next-Gen Opt" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-4 border border-metro-200 dark:border-metro-800 dark:bg-metro-900/50">
                  <span className="text-metro-500">{item.icon}</span>
                  <span className="font-bold tracking-wider">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 w-full lg:w-1/2 relative h-[500px]">
            {/* Abstract aesthetic graphic */}
            <div className="absolute inset-0 border-2 border-metro-950 dark:border-metro-800 p-4">
              <div className="w-full h-full bg-metro-100 dark:bg-metro-900 relative overflow-hidden flex items-center justify-center">
                <Hexagon size={200} className="text-metro-200 dark:text-metro-800 absolute animate-spin-slow opacity-20" />
                <div className="absolute w-full h-[2px] bg-metro-500 top-1/2 -translate-y-1/2 shadow-[0_0_15px_#7c3aed]"></div>
                <div className="z-10 bg-metro-950 dark:bg-white text-white dark:text-black font-display font-black text-6xl tracking-tighter p-6 transform -rotate-12 mix-blend-difference">
                  MM_SYS_CORE
                </div>
              </div>
            </div>
            {/* Cut corners decoration */}
            <div className="absolute -top-2 -left-2 w-4 h-4 bg-white dark:bg-metro-950"></div>
            <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-white dark:bg-metro-950"></div>
          </div>
        </div>
      </section>

      {/* --- TEAM SECTION --- */}
      <section id="team" className="relative py-32 px-6 md:px-16 border-t border-metro-200 dark:border-metro-800 bg-metro-950 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="font-mono text-xs tracking-[0.3em] font-bold text-metro-500 uppercase block mb-4">03. Operators</span>
              <h2 className="font-display text-4xl md:text-6xl font-black uppercase">THE TEAM</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TeamCard name="JASPAL" role="DIRECTOR / CODE" img="JL" />
            <TeamCard name="RAVINDER" role="ART / WORLD" img="RR" />
            <TeamCard name="DIVYA" role="AUDIO / VFX" img="DV" />
          </div>
        </div>
      </section>

      {/* --- CONTACT & FOOTER --- */}
      <section id="contact" className="relative py-32 px-6 md:px-16 border-t border-metro-200 dark:border-metro-800 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          <SectionHeader title="04. Connect" subtitle="Open Comms" className="items-center text-center mb-12" />

          <h2 className="font-display text-5xl md:text-7xl font-black uppercase mb-8">
            READY TO JOIN <br /> THE SIMULATION?
          </h2>

          <p className="font-mono text-metro-600 dark:text-metro-400 max-w-xl mx-auto mb-12">
            Whether you're looking to collaborate, pitch an idea, or just talk games, our communication channels are open.
          </p>

          <a href="mailto:hello@metromaniac.com" className="group relative px-12 py-6 bg-metro-950 dark:bg-white text-white dark:text-black font-display font-black tracking-widest text-xl uppercase overflow-hidden flex items-center gap-4">
            <Mail className="relative z-10" />
            <span className="relative z-10">ping@metromaniac.com</span>
            <div className="absolute inset-0 bg-metro-500 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
          </a>
        </div>

        {/* Giant background text */}
        <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 font-display font-black text-[15rem] md:text-[25rem] text-metro-50 dark:text-metro-900/40 whitespace-nowrap pointer-events-none z-0">
          METRO
        </div>
      </section>

      <footer className="border-t border-metro-200 dark:border-metro-800 py-8 px-6 md:px-16 bg-white dark:bg-metro-950 relative z-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-display font-bold tracking-widest text-sm">
            © 2026 METROMANIAC STUDIOS
          </div>
          <div className="flex gap-6 font-mono text-xs text-metro-500 dark:text-metro-400 uppercase tracking-widest">
            <a href="#" className="hover:text-metro-950 dark:hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-metro-950 dark:hover:text-white transition-colors">Discord</a>
            <a href="#" className="hover:text-metro-950 dark:hover:text-white transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

// --- SUBCOMPONENTS ---

function SectionHeader({ title, subtitle, className = "" }: { title: string, subtitle: string, className?: string }) {
  return (
    <div className={`flex flex-col ${className}`}>
      <span className="font-mono text-xs tracking-[0.3em] font-bold text-metro-500 uppercase mb-4">{subtitle}</span>
      <h2 className="font-display text-4xl md:text-6xl font-black uppercase text-metro-950 dark:text-white">{title}</h2>
    </div>
  );
}

function ProjectCard({ title, category, desc, color, imgPlaceholder }: { title: string, category: string, desc: string, color: string, imgPlaceholder: string }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group relative border-2 border-metro-950 dark:border-metro-800 bg-white dark:bg-metro-950 overflow-hidden cursor-pointer"
    >
      {/* Image Area */}
      <div className="h-64 bg-metro-100 dark:bg-metro-900 relative p-4 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 50%)', backgroundSize: '10px 10px' }}></div>
        <span className="font-display font-black text-8xl text-metro-300 dark:text-metro-800 mix-blend-overlay transform group-hover:scale-110 transition-transform duration-500">{imgPlaceholder}</span>

        {/* Neon Accents */}
        <div className="absolute top-0 right-0 w-16 h-16 border-r-4 border-t-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 m-4" style={{ borderColor: color }}></div>
        <div className="absolute bottom-0 left-0 w-16 h-16 border-l-4 border-b-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 m-4" style={{ borderColor: color }}></div>
      </div>

      {/* Content */}
      <div className="p-8 relative">
        <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: color }}></div>
        <span className="font-mono text-[10px] tracking-[0.2em] font-bold text-metro-500 mb-2 block">{category}</span>
        <h3 className="font-display text-2xl font-black uppercase mb-4 group-hover:text-metro-500 transition-colors" style={{ hover: { color } } as any}>{title}</h3>
        <p className="font-mono text-sm text-metro-600 dark:text-metro-400">{desc}</p>

        <div className="mt-8 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-metro-950 dark:text-white group-hover:text-metro-500 transition-colors" style={{ hover: { color } } as any}>
          <span>View_Data</span>
          <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}

function TeamCard({ name, role, img }: { name: string, role: string, img: string }) {
  return (
    <div className="group relative border border-metro-800 bg-metro-900 p-6 overflow-hidden">
      <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-metro-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>

      <div className="w-full aspect-square mb-6 bg-metro-950 relative overflow-hidden flex flex-col justify-between p-4">
        {/* Abstract portrait placeholder */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display font-black text-9xl text-metro-800 opacity-50 group-hover:scale-110 transition-transform duration-500">{img}</div>
        <div className="relative z-10 w-2 h-2 bg-metro-500"></div>
        <div className="relative z-10 font-mono text-[10px] text-metro-500 self-end">ID:{Math.floor(Math.random() * 9000) + 1000}</div>
      </div>

      <h3 className="font-display text-2xl font-black uppercase tracking-wide mb-1 group-hover:text-metro-500 transition-colors">{name}</h3>
      <span className="font-mono text-xs tracking-widest text-metro-400 block">{role}</span>
    </div>
  );
}
