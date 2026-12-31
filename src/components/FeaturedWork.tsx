import React from "react";
import { SparkleIcon } from "./Icons";
import { GridCrossStar } from "./GridCrossStar";
import { TilesBg } from "./TilesBg";

interface ProjectCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  stat1Value: string;
  stat1Label: string;
  stat2Value: string;
  stat2Label: string;
  reverse?: boolean;
}

const projects: ProjectCard[] = [
  {
    id: "fitness-app",
    title: "Restaurant Mobile App | Seamless Food Ordering Experience",
    description:
      "The design focuses on clear navigation, accessible information, easy service discovery, and a seamless user journey from onboarding to daily tracking. Created a clean, high-contrast mobile experience that keeps users engaged and motivated.",
    image: "/images/work/p1a.png",
    imageAlt: "Fitness and mobile app UI showcase",
    href: "https://dribbble.com/shots/27297568-Fitness-Health-Mobile-App-Design",
    stat1Value: "92%",
    stat1Label: "Workflow efficiency",
    stat2Value: "78%",
    stat2Label: "Team productivity",
    reverse: false,
  },
  {
    id: "dignity-health",
    title: "Healthcare Website | Trusted Care & Appointment Experience",
    description:
      "The design focuses on clear navigation, accessible healthcare information, easy service discovery, and a seamless path to appointments and patient support. Created a clean and credible healthcare experience that makes important medical resources effortless to reach.",
    image: "/images/work/p2a.png",
    imageAlt: "Dignity Health responsive healthcare website mockup",
    href: "https://www.behance.net/gallery/257372103/Medical-Healthcare-Website-Design",
    stat1Value: "92%",
    stat1Label: "Workflow efficiency",
    stat2Value: "78%",
    stat2Label: "Team productivity",
    reverse: true,
  },
  {
    id: "ashray-dashboard",
    title: "Non Profit Organization | Analytics & Donor Dashboard",
    description:
      "A comprehensive dashboard designed to track active campaigns, donor health, revenue trends, and retention metrics in real time. Built for fast decision-making with clear data hierarchy and modular reporting components.",
    image: "/images/work/p3a.png",
    imageAlt: "Ashray non-profit organization analytics dashboard",
    href: "https://dribbble.com/shots/27551124-Non-Profit-CRM-Dashboard-Design",
    stat1Value: "94%",
    stat1Label: "Reporting clarity",
    stat2Value: "81%",
    stat2Label: "Team productivity",
    reverse: false,
  },
  {
    id: "ecommerce-app",
    title: "E-commerce Mobile App | Seamless Shopping Experience",
    description:
      "A modern e-commerce mobile app designed to make product discovery, browsing, comparison, and purchasing simple, intuitive, and frictionless across the entire shopping journey—reducing checkout friction and boosting conversions.",
    image: "/images/work/p4a.png",
    imageAlt: "E-commerce headset mobile app UI showcase",
    href: "https://dribbble.com/shots/27303632-Headset-Product-Mobile-App",
    stat1Value: "92%",
    stat1Label: "Workflow efficiency",
    stat2Value: "78%",
    stat2Label: "Team productivity",
    reverse: true,
  },
  {
    id: "prosperico-saas",
    title: "High-Converting SaaS Website Design of Complex Products",
    description:
      "A conversion-focused SaaS platform website designed to simplify complex logistics and return workflows, communicate value clearly, build immediate trust, and guide visitors smoothly toward downloading and booking.",
    image: "/images/work/p5a.png",
    imageAlt: "Prosperico SaaS laptop mockup showcase",
    href: "https://www.behance.net/gallery/257353739/Return-Pickup-Website-Design",
    stat1Value: "76%",
    stat1Label: "Workflow efficiency",
    stat2Value: "78%",
    stat2Label: "Team productivity",
    reverse: false,
  },
];

export function FeaturedWork() {
  return (
    <section
      id="work"
      className="relative bg-[#0b0018] pb-24 pt-16 sm:pb-32 sm:pt-20 lg:pb-36 lg:pt-24"
      style={{ overflowX: "clip" }}
    >
      {/* Balanced Figma Tiles Background with soft edge masks + pulsing '+' marks */}
      <TilesBg
        delayA="0.8s"
        delayB="3.4s"
        className="absolute -left-[80px] top-[0px] h-[660px] opacity-85 mix-blend-lighten sm:-left-[40px]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 80% at 35% 50%, black 42%, transparent 90%)",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 35% 50%, black 42%, transparent 90%)",
        }}
      />
      <TilesBg
        delayA="2.2s"
        delayB="4.6s"
        className="absolute -right-[80px] top-[30px] h-[660px] -scale-x-100 opacity-85 mix-blend-lighten sm:-right-[40px]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 80% at 35% 50%, black 42%, transparent 90%)",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 35% 50%, black 42%, transparent 90%)",
        }}
      />
      <GridCrossStar
        size="md"
        delay="1.1s"
        duration="6.8s"
        className="left-[5%] top-[6%] hidden lg:block"
      />
      <GridCrossStar
        size="sm"
        delay="3.8s"
        duration="7.4s"
        variant="white"
        className="right-[6%] top-[9%] hidden lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-8 xl:px-0 2xl:max-w-[1380px]">
        {/* Centered Header matching Figma 6273:2206 */}
        <div className="mx-auto max-w-[820px] text-center">
          <div className="inline-flex items-center gap-2 rounded-[10px] border border-[#9c4fff33] bg-gradient-to-l from-[#110522] to-[#381960] px-4 py-2 font-inter text-[14px] font-normal text-[#e5d1ff] shadow-[inset_1px_-2px_3px_0px_#9c4fff40]">
            <SparkleIcon className="h-3.5 w-3.5 text-[#d7b9fc]" />
            <span>Most Feature Work</span>
          </div>

          <h2 className="mt-6 bg-gradient-to-b from-white via-[#ebdcfe] to-[#d7b9fc] bg-clip-text text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-transparent sm:text-[50px] lg:text-[62px]">
            Getting Started with Smarter
            <br />
            Design, Supercharged by AI.
          </h2>

          <p className="mx-auto mt-5 max-w-[540px] font-inter text-[16px] leading-[1.6] text-[#dec4ff] sm:text-[18px]">
            From wireframes to launch, we blend AI tools with strategy to
            deliver faster, sharper, and data-led design results.
          </p>
        </div>

        {/* Sticky Stacking Cards Container (exact creatibuzstudio.com scroll-stack behavior) */}
        <div className="mt-14 flex flex-col gap-10 pb-8 sm:mt-16 sm:gap-12">
          {projects.map((project, index) => {
            // Stepped top offsets so previous cards peek cleanly behind each scrolling card
            const stickyTop = 88 + index * 16;

            return (
              <article
                key={project.id}
                className="relative overflow-hidden rounded-[20px] border-[4px] border-white/10 bg-[#240551] shadow-[0_-10px_40px_rgba(0,0,0,0.45)] sm:border-[5px] md:sticky"
                style={{
                  top: `${stickyTop}px`,
                  zIndex: 10 + index,
                }}
              >
                {/* Delicate inverted Figma dot-pattern.png across card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen"
                >
                  <img
                    src="/images/dot-pattern.png"
                    alt=""
                    className="h-full w-full rotate-180 object-cover opacity-[0.22]"
                    style={{ filter: "invert(1)" }}
                  />
                </div>

                {/* Exact Figma vertical black fade inside card (6281:7763) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#00000000] via-[#070011]/55 to-[#000000]"
                />

                {/* Card Content Grid (alternates Image Left / Image Right like Figma!) */}
                <div className="relative z-10 grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:min-h-[540px] lg:grid-cols-12 lg:gap-10 lg:p-10">
                  {/* Mockup Image Column */}
                  <div
                    className={`lg:col-span-7 ${
                      project.reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[678/500] w-full overflow-hidden rounded-[14px] bg-white/95 shadow-[0_18px_48px_rgba(0,0,0,0.38)]">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Text & Stats Column */}
                  <div
                    className={`flex h-full flex-col justify-between py-1 lg:col-span-5 ${
                      project.reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div>
                      <h3 className="text-[24px] font-bold leading-[1.2] tracking-[-0.02em] text-white sm:text-[28px]">
                        {project.title}
                      </h3>

                      <p className="mt-5 text-[15.5px] font-light leading-[1.6] text-white/85 sm:text-[17px]">
                        {project.description}
                      </p>

                      {/* Exact Figma View Full Project Button (6281:7950) */}
                      <div className="mt-8">
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="figma-btn-primary relative inline-flex h-[52px] w-[201px] items-center justify-between overflow-hidden pl-[17px] pr-[8px] font-inter text-[16px] font-medium tracking-[-0.4px] text-white"
                        >
                          <img
                            src="/images/btn-gradient.svg"
                            alt=""
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-[51px] left-1/2 h-[64px] w-[175px] max-w-none -translate-x-1/2"
                          />
                          <span className="relative z-10 whitespace-nowrap leading-[24px]">
                            View Full Project
                          </span>
                          <span className="relative z-10 inline-flex h-[35.3px] w-[35.3px] shrink-0 items-center justify-center rounded-[10px] bg-black/30">
                            <img
                              src="/images/arrow-white.svg"
                              alt=""
                              aria-hidden="true"
                              className="h-[22px] w-[22px] -rotate-45"
                            />
                          </span>
                        </a>
                      </div>
                    </div>

                    {/* 2 Stat Columns matching Figma */}
                    <div className="mt-10 flex flex-wrap gap-10 border-t border-white/10 pt-6 lg:mt-14 lg:border-t-0 lg:pt-0">
                      <div>
                        <div className="text-[28px] font-medium leading-tight tracking-[-0.03em] text-white sm:text-[32px]">
                          {project.stat1Value}
                        </div>
                        <div className="mt-1 text-[15px] text-[#adadad] sm:text-[16px]">
                          {project.stat1Label}
                        </div>
                      </div>
                      <div>
                        <div className="text-[28px] font-medium leading-tight tracking-[-0.03em] text-white sm:text-[32px]">
                          {project.stat2Value}
                        </div>
                        <div className="mt-1 text-[15px] text-[#adadad] sm:text-[16px]">
                          {project.stat2Label}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
