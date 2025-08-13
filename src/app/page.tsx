import CTA from "@/components/CTA";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Goals from "@/components/Goals";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="min-h-screen">
     <Header />
     <Hero />
     <Features />
     <Goals />
      <Team />
      <Testimonials />
      <CTA />
     <Footer />
    </div>
  );
}
