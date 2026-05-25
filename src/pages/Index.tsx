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
import ConnectTeaser from "@/components/ConnectTeaser";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const faqs = [
  { q: "How do you price engagements?", a: "Most agencies charge more for less. Our Starter package begins at $2,000/month and already includes paid ads + social media management. Higher tiers add content, email marketing, AI automations, and CRM systems built to drive real growth." },
  { q: "What industries do you specialize in?", a: "From startups building momentum to Fortune 500 brands expanding their reach, we partner with businesses across multiple industries to create scalable, growth-driven marketing strategies." },
  { q: "Do you guarantee results?", a: "We stand behind our work. If you don't see results within 90 days, we keep working until you do." },
  { q: "How long until I see results?", a: "Expect early signal in 30 days, traction in 60–90, and compounding growth from month four." },
  { q: "Do you work internationally?", a: "Yes — we have clients across north america, europe, and asia. We're a remote-first studio." },
];


const Index = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Revenhaus — ROI Driven Marketing for High-Ticket Businesses"
        description="Premium marketing studio for high-ticket brands. Paid media, brand, SEO, content, and financing — guaranteed results or we work for free."
        path="/"
        jsonLd={faqSchema}
      />

      <HelloIntro />
      <Navbar />
      <Hero />
      <About />
      <Process />
      <Services />
      <CaseStudies />
      <ConnectTeaser />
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
