import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import ProblemSolution from "@/app/components/ProblemSolution";
import HowItWorks from "@/app/components/HowItWorks";
import Features from "@/app/components/Features";
import DemoNarrative from "@/app/components/DemoNarrative";
import Audience from "@/app/components/Audience";
import CoreMVP from "@/app/components/CoreMVP";
import CTA from "@/app/components/CTA";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSolution />
        <HowItWorks />
        <Features />
        <DemoNarrative />
        <Audience />
        <CoreMVP />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
