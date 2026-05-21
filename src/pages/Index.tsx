import Navbar from "@/components/Navbar";
import HelloIntro from "@/components/HelloIntro";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Process from "@/components/Process";
import Services from "@/components/Services";
import CaseStudies from "@/components/CaseStudies";
import Testimonials from "@/components/Testimonials";
import StatementMarquee from "@/components/StatementMarquee";
import FAQ from "@/components/FAQ";
import GuaranteeBanner from "@/components/GuaranteeBanner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HelloIntro />
      <Navbar />
      <Hero />
      <About />
      <Process />
      <Services />
      <CaseStudies />
      <Testimonials />
      <StatementMarquee />
      <FAQ />
      <GuaranteeBanner />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
