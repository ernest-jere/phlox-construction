import React, { useState } from 'react';
import { ArrowRight, Check, Briefcase, MessageSquare, Globe, Share2 } from 'lucide-react';


export default function FooterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="contact" className="bg-bg-canvas text-text-body border-t border-border-subtle">
      {/* 4-Column Main Footer */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-card-gap">
        {/* Column 1: Brand Summary & Socials */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="font-heading text-xl font-extrabold text-text-heading">
              Sandless
            </span>
            <span className="h-4 w-0.5 bg-brand-primary" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-text-body">
              Construction
            </span>
          </div>
          <p className="text-xs leading-relaxed text-text-body">
            Engineering landmark commercial developments, civil infrastructure, and sustainable
            industrial facilities with uncompromising safety and precision.
          </p>
          <div className="flex items-center gap-3 pt-1 text-text-heading">
                     <a href="#contact" aria-label="Portfolio" className="hover:text-brand-primary transition-colors">
           <Briefcase size={15} />
         </a>
         <a href="#contact" aria-label="Social" className="hover:text-brand-primary transition-colors">
           <MessageSquare size={15} />
         </a>

            <a href="#contact" aria-label="Website" className="hover:text-brand-primary transition-colors">
              <Globe size={15} />
            </a>
            <a href="#contact" aria-label="Share" className="hover:text-brand-primary transition-colors">
              <Share2 size={15} />
            </a>
          </div>
        </div>

        {/* Column 2: Useful Links */}
        <div className="space-y-4">
          <h4 className="font-heading text-sm font-bold text-text-heading pl-3 border-l-2 border-border-accent">
            Useful Links
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <a href="#about" className="hover:text-brand-primary transition-colors">
                New Construction Updates
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-brand-primary transition-colors">
                Our Terms And Conditions
              </a>
            </li>
            <li>
              <a href="#team" className="hover:text-brand-primary transition-colors">
                Accreditation &amp; Standards
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-brand-primary transition-colors">
                Health &amp; Safety Policy
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Us */}
        <div className="space-y-4">
          <h4 className="font-heading text-sm font-bold text-text-heading pl-3 border-l-2 border-border-accent">
            Contact Us
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>Contact@SandlessGroup.com</li>
            <li>Info@SandlessConstruction.com</li>
            <li>14 Industrial Park, Sandton</li>
            <li>+27 (0)11 555 0194</li>
          </ul>
        </div>

        {/* Column 4: Newsletter Pill Input */}
        <div className="space-y-4">
          <h4 className="font-heading text-sm font-bold text-text-heading pl-3 border-l-2 border-border-accent">
            Newsletter
          </h4>
          <p className="text-xs leading-relaxed text-text-body">
            Subscribe to receive quarterly project case studies, tender announcements, and safety
            briefings.
          </p>

          <form
            onSubmit={handleSubscribe}
            className="flex items-center p-1 rounded-pill bg-bg-surface-subtle border border-border-subtle"
          >
            <input
              type="email"
              required
              placeholder="Enter Your Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent px-3.5 py-2 text-xs text-text-heading placeholder:text-text-body outline-none"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="w-8 h-8 rounded-pill bg-brand-primary hover:bg-brand-primary-hover text-text-inverse flex items-center justify-center shrink-0 cursor-pointer transition-colors"
            >
              {subscribed ? <Check size={14} /> : <ArrowRight size={14} />}
            </button>
          </form>

          {subscribed && (
            <p className="text-[11px] font-semibold text-text-accent">
              Subscribed! Thank you for joining our briefing list.
            </p>
          )}
        </div>
      </div>

      {/* Bottom Purple Copyright Bar */}
      <div className="bg-bg-surface-footer text-text-inverse/80 py-5 px-6 text-center text-xs">
        &copy; {new Date().getFullYear()} Sandless Construction Group. All Rights Reserved.
      </div>
    </footer>
  );
}
