import React from 'react';
import { ArrowRight, Award } from 'lucide-react';
import SiteLeftImg from '../assets/SiteLeftImage.png';
import SiteRightImg from '../assets/SiteRightTopImage.png';

export default function AboutSection() {
  return (
    <section id="about" className="py-section-y bg-bg-canvas text-text-body">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Overlapping Editorial Photo Collage */}
        <div className="lg:col-span-6 relative pb-12 sm:pb-16">
          {/* Primary Warm-Tinted Construction Site Photo */}
          <div className="w-4/5 aspect-[4/3] overflow-hidden rounded-none shadow-md relative">
            <img
              src={SiteLeftImg}
              alt="Engineers inspecting structural steelwork"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-brand-highlight/25 mix-blend-multiply pointer-events-none" />
          </div>

          {/* Overlapping Secondary High-Rise Crane Photo */}
          <div className="w-3/5 aspect-[4/3] overflow-hidden rounded-none shadow-2xl border-8 border-bg-canvas absolute right-0 bottom-0">
            <img
              src={SiteRightImg}
              alt="Commercial high-rise cranes at dusk"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Editorial Copy & Inset Callout */}
        <div className="lg:col-span-6 space-y-6">
          {/* Eyebrow Label */}
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-brand-primary" />
            <span className="text-xs font-bold uppercase tracking-widest text-text-accent">
              About Sandless Group
            </span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-text-heading leading-tight">
            We Are The Leader In Construction
          </h2>

          <p className="font-body text-sm sm:text-base text-text-body leading-relaxed">
            From large-scale commercial towers to heavy civil infrastructure, Sandless Group combines
            modern BIM engineering with disciplined on-site project management to deliver complex
            builds on schedule and within budget.
          </p>

          {/* Inset Quote / Highlight Block ("Site Push In Text") */}
          <div className="p-5 bg-bg-surface-subtle rounded-sm border-l-4 border-border-accent">
            <p className="font-body text-xs sm:text-sm text-text-body leading-relaxed">
              &ldquo;Every structure we raise is backed by rigorous quality assurance, zero-harm
              safety protocols, and sustainable material sourcing tailored for long-term resilience.&rdquo;
            </p>
          </div>

          {/* Certification & CTA Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <a
              href="#team"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-pill bg-brand-primary hover:bg-brand-primary-hover text-text-inverse text-xs font-bold uppercase tracking-wider shadow-md transition-all"
            >
              <span>Read More</span>
              <ArrowRight size={15} />
            </a>

            <div className="flex items-center gap-2 text-xs font-semibold text-text-heading">
              <Award size={18} className="text-brand-primary" />
              <span>CIDB Grade 9 &amp; ISO Accredited</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
