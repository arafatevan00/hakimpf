import React from "react";
import { PageLoader } from "@/components/PageLoader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutStats } from "@/components/AboutStats";
import { ShowcaseCarousel } from "@/components/ShowcaseCarousel";
import { Services } from "@/components/Services";
import { Journey } from "@/components/Journey";
import { DesignProcess } from "@/components/DesignProcess";
import { FeaturedWork } from "@/components/FeaturedWork";
import { CtaBanner } from "@/components/CtaBanner";
import { Experiences } from "@/components/Experiences";
import { Pricing } from "@/components/Pricing";
import { Faq } from "@/components/Faq";
import { Testimonials } from "@/components/Testimonials";
import { Blog } from "@/components/Blog";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090014] text-white">
      <PageLoader />
      <Navbar />
      <Hero />
      <AboutStats />
      <ShowcaseCarousel />
      <Services />
      <FeaturedWork />
      <CtaBanner />
      <Experiences />
      <Journey />
      <DesignProcess />
      <Pricing />
      <Faq />
      <Testimonials />
      <Blog />
      <Footer />
    </main>
  );
}
