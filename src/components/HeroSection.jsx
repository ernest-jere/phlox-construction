import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import craneBg from '../assets/IndustrialCraneBackground.png';
import SiteHero from '../assets/SiteConstWorkerHero.png';


export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative bg-bg-surface-hero text-text-inverse overflow-hidden py-16 md:py-24"
    >
      {/* Subtle Industrial Crane Background Texture */}
      <div
        className="absolute inset-0 opacity-15 bg-cover bg-center mix-blend-luminosity pointer-events-none"
        style={{
          backgroundImage: `url(${craneBg})`
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-pill bg-white/10 border border-white/15 text-xs font-medium text-neutral-gray-200">
            <ShieldCheck size={15} className="text-brand-primary" />
            <span>ISO 9001 &amp; ISO 45001 Certified Engineering</span>
          </div>

          <div className="space-y-2">
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-text-inverse leading-tight">
              Innovation
            </h1>
            <div className="flex items-center gap-3.5 pl-1">
              <span className="w-1 h-8 bg-brand-primary shrink-0" />
              <p className="font-heading text-2xl sm:text-3xl font-medium text-neutral-gray-200 tracking-wide">
                Construction
              </p>
            </div>
          </div>

          <p className="font-body text-sm sm:text-base text-neutral-gray-200/85 leading-relaxed max-w-lg">
            Delivering precision structural engineering, commercial developments, and turnkey
            industrial infrastructure built to enduring safety and architectural standards.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#about"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-pill bg-brand-primary hover:bg-brand-primary-hover text-text-inverse text-xs font-bold uppercase tracking-wider shadow-lg transition-all"
            >
              <span>Read More</span>
              <ArrowRight size={16} />
            </a>

            <a
              href="#team"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-pill border border-white/25 hover:border-brand-primary text-text-inverse text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Our Leadership
            </a>
          </div>
        </div>

                {/* Right Visual Column with Golden Brand Highlight Circle */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end relative">
          <div className="relative w-72 h-80 sm:w-96 sm:h-[26rem] flex items-end justify-center">
            {/* Golden Amber Backdrop Circle from Figma Token */}
            <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-pill bg-brand-highlight shadow-2xl mb-4" />

            {/* Cutout Engineer Portrait (Rises naturally over the circle without clipping head/shoulders) */}
            <img
              src={SiteHero}
              alt="Site Engineer Reviewing Blueprints"
              className="absolute bottom-4 w-72 sm:w-88 h-auto max-h-full object-contain object-bottom drop-shadow-2xl pointer-events-none"
            />

            {/* Floating Project Stat Badge */}
            <div className="absolute bottom-1 -left-2 sm:left-0 z-10 px-4 py-3 rounded-sm bg-bg-canvas text-text-heading shadow-xl border-l-4 border-border-accent">
              <p className="font-heading text-lg font-extrabold leading-none">25+ Years</p>
              <p className="text-[11px] text-text-body font-medium mt-1">
                Industrial Excellence
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
