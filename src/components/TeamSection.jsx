import React from 'react';
import { Briefcase, MessageSquare, Globe, Mail } from 'lucide-react';
import janeImg from '../assets/Jane Mane.png';
import donaldImg from '../assets/Donald Becker.png';
import jonImg from '../assets/Jon Malkinson.png';
import haileyImg from '../assets/Hailey Miller.png';

const TEAM_MEMBERS = [
  {
    id: 1,
    name: 'Jane Mane',
    role: 'Founder And Chairman',
    image: janeImg
  },
  {
    id: 2,
    name: 'Donald Becker',
    role: 'Chief Civil Engineer',
    image: donaldImg
  },
  {
    id: 3,
    name: 'Jon Malkinson',
    role: 'Site Operations Director',
    image: jonImg
  },
  {
    id: 4,
    name: 'Hailey Miller',
    role: 'Lead Structural Architect',
    image: haileyImg
  }
];


export default function TeamSection() {
  return (
    <section id="team" className="py-section-y bg-bg-canvas text-text-body border-t border-border-subtle">
      <div className="max-w-6xl mx-auto px-6">
        {/* Centered Section Header */}
        <div className="text-center max-w-xl mx-auto mb-14 space-y-3">
          <div className="flex flex-col items-center gap-2">
            <span className="w-8 h-0.5 bg-brand-primary" />
            <span className="text-xs font-bold uppercase tracking-widest text-text-accent">
              Our Team
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-text-heading leading-tight">
            Meet With Sandless Team Member
          </h2>
        </div>

        {/* 4-Column Leadership Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-card-gap">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="group bg-bg-canvas border border-border-subtle rounded-none overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              {/* Sharp Rectangular Portrait */}
              <div className="aspect-[4/5] w-full overflow-hidden bg-bg-surface-subtle">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Member Info & Social Row */}
              <div className="p-5 space-y-2">
                <p className="text-xs font-medium text-text-body">{member.role}</p>
                <h3 className="font-heading text-lg font-bold text-text-heading">
                  {member.name}
                </h3>

                <div className="flex items-center gap-3 pt-2 text-text-heading">
                                 <a
                 href="#team"
                 aria-label={`${member.name} Social`}
                 className="hover:text-brand-primary transition-colors"
               >
                 <MessageSquare size={14} />
               </a>
               <a
                 href="#team"
                 aria-label={`${member.name} Portfolio`}
                 className="hover:text-brand-primary transition-colors"
               >
                 <Briefcase size={14} />
               </a>

                  <a
                    href="#team"
                    aria-label={`${member.name} Website`}
                    className="hover:text-brand-primary transition-colors"
                  >
                    <Globe size={14} />
                  </a>
                  <a
                    href="#contact"
                    aria-label={`Email ${member.name}`}
                    className="hover:text-brand-primary transition-colors"
                  >
                    <Mail size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
