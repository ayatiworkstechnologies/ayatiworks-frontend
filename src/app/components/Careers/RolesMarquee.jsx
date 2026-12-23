"use client";

import { useReducedMotion } from "framer-motion";
import Image from "next/image";

const roles = [
  { title: "SEO Content Writers & Strategists", icon: "/icon/1.png" },
  { title: "Digital Marketing Managers", icon: "/icon/2.png" },
  { title: "Social Media & Performance Marketing Specialists", icon: "/icon/3.png" },
  { title: "UI/UX Designers", icon: "/icon/4.png" },
  { title: "Programmatic & Media Buying Experts", icon: "/icon/5.png" },
  { title: "Brand Storytellers & PR Specialists", icon: "/icon/6.png" },
];

function RoleCard({ role, index, duplicate = false }) {
  return (
    <article
      aria-hidden={duplicate || undefined}
      className="relative flex h-[196px] w-[278px] shrink-0 flex-col justify-between overflow-hidden rounded-[18px] border border-primary/10 bg-white p-5 shadow-[0_14px_34px_rgba(10,73,145,0.08)] sm:w-[310px] sm:p-6"
    >
      <span className="font-primary text-sm tracking-[0.16em] text-secondary">
        {String(index + 1).padStart(2, "0")}
      </span>
      <Image src={role.icon} alt="" width={76} height={76} className="absolute right-4 top-4 h-[76px] w-[76px] object-contain opacity-90 sm:right-5 sm:top-5" />
      <h3 className="max-w-[225px] font-secondary text-xl font-semibold leading-[1.15] text-primary sm:text-[22px]">
        {role.title}
      </h3>
      <span className="h-1 w-12 rounded-full bg-secondary" />
    </article>
  );
}

export default function RolesMarquee() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="section overflow-hidden bg-white">
      <div className="mx-auto section-container">
        <header>
          <h2 className="section-title text-left">Roles We Hire For</h2>
          <div className="mt-3 h-[4px] w-28 rounded-full bg-secondary md:w-40" />
          <p className="mt-4 font-secondary text-lg text-secondary sm:text-xl">
            We’re always on the lookout for driven people who want to grow with us.
          </p>
        </header>
      </div>

      <div className="role-marquee mt-8 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-20" />
        <div className={`role-track flex w-max gap-4 px-4 sm:gap-5 sm:px-8 ${shouldReduceMotion ? "role-track--static" : ""}`}>
          <div className="flex shrink-0 gap-4 sm:gap-5">
            {roles.map((role, index) => <RoleCard key={role.title} role={role} index={index} />)}
          </div>
          <div className="flex shrink-0 gap-4 sm:gap-5" aria-hidden="true">
            {roles.map((role, index) => <RoleCard key={`${role.title}-duplicate`} role={role} index={index} duplicate />)}
          </div>
        </div>
      </div>

      <style jsx>{`
        .role-marquee { position: relative; }
        .role-track { animation: roles-marquee 36s linear infinite; }
        .role-marquee:hover .role-track, .role-marquee:focus-within .role-track { animation-play-state: paused; }
        .role-track--static { animation: none; overflow-x: auto; scrollbar-width: thin; }
        @keyframes roles-marquee { to { transform: translateX(calc(-50% - 10px)); } }
        @media (max-width: 639px) { @keyframes roles-marquee { to { transform: translateX(calc(-50% - 8px)); } } }
        @media (prefers-reduced-motion: reduce) { .role-track { animation: none; overflow-x: auto; } }
      `}</style>
    </section>
  );
}
