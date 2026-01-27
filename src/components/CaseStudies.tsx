import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp, Target, Users, DollarSign, BarChart3, Zap, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

const caseStudies = [
  {
    id: 1,
    client: "LuxeFinance Co.",
    industry: "Financial Services",
    result: "5.2x ROAS",
    revenue: "$2.4M",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    challenge: "Struggling to acquire high-net-worth clients through digital channels with a $150 CAC target.",
    solution: "Implemented precision-targeted LinkedIn campaigns combined with educational content funnels and retargeting sequences.",
    timeline: "6 months",
    metrics: [
      { label: "Cost Per Lead", before: "$180", after: "$42", icon: DollarSign },
      { label: "Conversion Rate", before: "2.1%", after: "8.7%", icon: TrendingUp },
      { label: "Monthly Leads", before: "45", after: "320", icon: Users },
      { label: "Deal Size Avg", before: "$12K", after: "$28K", icon: Target },
    ],
    testimonial: "Brand Precision transformed our entire client acquisition strategy. The results exceeded every expectation.",
    testimonialAuthor: "Sarah Chen, CMO"
  },
  {
    id: 2,
    client: "Elite Properties Group",
    industry: "Luxury Real Estate",
    result: "8.7x ROAS",
    revenue: "$18M",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    challenge: "Low brand visibility in a saturated luxury market with declining organic reach and engagement.",
    solution: "Created immersive virtual tour experiences paired with influencer partnerships and geo-targeted social campaigns.",
    timeline: "8 months",
    metrics: [
      { label: "Brand Awareness", before: "12%", after: "67%", icon: BarChart3 },
      { label: "Qualified Inquiries", before: "8/mo", after: "95/mo", icon: Users },
      { label: "Avg Property Value", before: "$1.2M", after: "$2.8M", icon: DollarSign },
      { label: "Time to Close", before: "120 days", after: "45 days", icon: Zap },
    ],
    testimonial: "The strategic approach to our brand positioning resulted in record-breaking sales quarters.",
    testimonialAuthor: "Marcus Webb, CEO"
  },
  {
    id: 3,
    client: "Premier Medical Aesthetics",
    industry: "Healthcare & Beauty",
    result: "4.8x ROAS",
    revenue: "$1.8M",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=600&fit=crop",
    challenge: "Difficulty standing out in a competitive aesthetic medicine market with strict advertising regulations.",
    solution: "Developed compliant educational content strategy with patient success stories and targeted local SEO optimization.",
    timeline: "5 months",
    metrics: [
      { label: "Organic Traffic", before: "2.3K/mo", after: "18K/mo", icon: TrendingUp },
      { label: "Booking Rate", before: "3.2%", after: "12.8%", icon: Target },
      { label: "Patient LTV", before: "$1,200", after: "$4,500", icon: DollarSign },
      { label: "Review Rating", before: "4.1", after: "4.9", icon: Users },
    ],
    testimonial: "They understood our industry constraints and delivered creative solutions that drove real growth.",
    testimonialAuthor: "Dr. Amanda Foster"
  },
  {
    id: 4,
    client: "Apex Venture Capital",
    industry: "Investment & VC",
    result: "6.3x ROAS",
    revenue: "$8.5M",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
    challenge: "Needed to attract quality deal flow and establish thought leadership in a competitive VC landscape.",
    solution: "Built comprehensive thought leadership platform with podcast series, industry reports, and strategic PR placements.",
    timeline: "10 months",
    metrics: [
      { label: "Inbound Deals", before: "12/mo", after: "85/mo", icon: Target },
      { label: "Media Mentions", before: "3/qtr", after: "45/qtr", icon: BarChart3 },
      { label: "LinkedIn Followers", before: "8K", after: "125K", icon: Users },
      { label: "Speaking Invites", before: "2/yr", after: "28/yr", icon: Zap },
    ],
    testimonial: "Brand Precision positioned us as the go-to firm in our sector. The deal flow speaks for itself.",
    testimonialAuthor: "Jonathan Park, Managing Partner"
  },
  {
    id: 5,
    client: "Meridian Wealth Advisors",
    industry: "Wealth Management",
    result: "7.1x ROAS",
    revenue: "$5.2M",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&h=600&fit=crop",
    challenge: "Aging client base with difficulty attracting next-gen high earners and modern wealth builders.",
    solution: "Launched digital-first brand refresh with targeted content for millennials and Gen-X professionals.",
    timeline: "7 months",
    metrics: [
      { label: "New Client Age", before: "58 avg", after: "42 avg", icon: Users },
      { label: "AUM Growth", before: "4%/yr", after: "23%/yr", icon: TrendingUp },
      { label: "Client Referrals", before: "5/mo", after: "32/mo", icon: Target },
      { label: "Digital Engagement", before: "1.2%", after: "8.5%", icon: BarChart3 },
    ],
    testimonial: "They helped us connect with a whole new generation of clients without alienating our existing base.",
    testimonialAuthor: "Rebecca Torres, President"
  }
];

const CaseStudyCard = ({ study, isExpanded, onToggle }: { 
  study: typeof caseStudies[0]; 
  isExpanded: boolean; 
  onToggle: () => void;
}) => (
  <motion.div className="group h-full">
    {/* Main card */}
    <div 
      onClick={onToggle}
      className="relative cursor-pointer border border-border/30 hover:border-gold/50 transition-all duration-500 overflow-hidden h-full flex flex-col"
    >
      {/* Image */}
      <div className="relative h-48 md:h-64 flex-shrink-0">
        <img
          src={study.image}
          alt={study.client}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-background/40 group-hover:bg-background/20 transition-colors duration-500" />
      </div>

      {/* Content */}
      <div className="p-5 md:p-6 flex flex-col flex-grow">
        <div className="flex-grow">
          {/* Top row */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-gold font-bold block mb-2">
                {study.industry}
              </span>
              <h3 className="text-xl md:text-2xl font-display font-bold uppercase tracking-tight text-foreground group-hover:text-gold transition-colors duration-300">
                {study.client}
              </h3>
            </div>
            <motion.div
              animate={{ rotate: isExpanded ? 45 : 0 }}
              className="w-10 h-10 rounded-full border-2 border-foreground/30 group-hover:border-gold group-hover:bg-gold flex items-center justify-center transition-all duration-300 flex-shrink-0"
            >
              <ArrowUpRight className="w-4 h-4 text-foreground/50 group-hover:text-background transition-colors duration-300" />
            </motion.div>
          </div>

          {/* Challenge preview */}
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
            {study.challenge}
          </p>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap gap-4 pt-4 border-t border-border/30">
          <div>
            <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-1">
              Result
            </span>
            <span className="text-xl font-display font-bold text-gradient-gold">
              {study.result}
            </span>
          </div>
          <div>
            <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-1">
              Revenue
            </span>
            <span className="text-xl font-display font-bold text-foreground">
              {study.revenue}
            </span>
          </div>
        </div>
      </div>
    </div>

    {/* Expanded detail panel */}
    <motion.div
      initial={false}
      animate={{ 
        height: isExpanded ? "auto" : 0,
        opacity: isExpanded ? 1 : 0
      }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden"
    >
      <div className="border border-t-0 border-gold/30 bg-charcoal-light p-5 md:p-6">
        {/* Challenge & Solution */}
        <div className="space-y-4 mb-6">
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gold font-bold mb-2">
              The Challenge
            </h4>
            <p className="text-foreground/80 text-sm leading-relaxed">
              {study.challenge}
            </p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gold font-bold mb-2">
              Our Solution
            </h4>
            <p className="text-foreground/80 text-sm leading-relaxed">
              {study.solution}
            </p>
          </div>
        </div>

        {/* Metrics breakdown */}
        <div className="mb-6">
          <h4 className="text-xs uppercase tracking-widest text-gold font-bold mb-4">
            Key Metrics
          </h4>
          <div className="grid grid-cols-2 gap-3">
            {study.metrics.map((metric, i) => (
              <div
                key={i}
                className="bg-background/50 border border-border/30 p-3"
              >
                <div className="flex items-center gap-2 mb-2">
                  <metric.icon className="w-3 h-3 text-gold" />
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">
                    {metric.label}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-foreground/50 line-through">
                    {metric.before}
                  </span>
                  <span className="text-gold">→</span>
                  <span className="text-sm font-bold text-gradient-gold">
                    {metric.after}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className="border-l-2 border-gold pl-4">
          <p className="text-sm font-display italic text-foreground/90 mb-2">
            "{study.testimonial}"
          </p>
          <span className="text-xs text-gold font-medium">
            — {study.testimonialAuthor}
          </span>
        </div>
      </div>
    </motion.div>
  </motion.div>
);

const CaseStudies = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const isMobile = useIsMobile();

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % caseStudies.length);
    setExpandedId(null);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + caseStudies.length) % caseStudies.length);
    setExpandedId(null);
  };

  return (
    <section id="case-studies" className="py-20 md:py-32 bg-charcoal relative overflow-hidden">
      {/* Giant background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="text-[20vw] font-display font-bold text-foreground/[0.02] uppercase tracking-tighter select-none">
          WORK
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 md:mb-20"
        >
          <span className="text-gold text-sm font-bold tracking-[0.3em] uppercase block mb-4">
            [Selected Work]
          </span>
          <h2 className="text-4xl md:text-7xl lg:text-8xl font-display font-bold uppercase tracking-tighter">
            Results that
            <span className="text-gradient-gold"> speak.</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg mt-4 md:mt-6 max-w-2xl">
            Every engagement is measured by impact. Here's a deep dive into how we've transformed brands and driven measurable growth.
          </p>
        </motion.div>

        {/* Mobile Carousel */}
        {isMobile ? (
          <div className="relative">
            {/* Carousel container */}
            <div className="overflow-hidden">
              <motion.div
                animate={{ x: `-${currentSlide * 100}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="flex"
              >
                {caseStudies.map((study) => (
                  <div key={study.id} className="w-full flex-shrink-0 px-1">
                    <CaseStudyCard
                      study={study}
                      isExpanded={expandedId === study.id}
                      onToggle={() => setExpandedId(expandedId === study.id ? null : study.id)}
                    />
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
              <button
                onClick={prevSlide}
                className="w-12 h-12 rounded-full border border-border/50 flex items-center justify-center hover:border-gold hover:bg-gold/10 transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-foreground" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {caseStudies.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentSlide(index);
                      setExpandedId(null);
                    }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      currentSlide === index ? "bg-gold w-6" : "bg-foreground/30"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="w-12 h-12 rounded-full border border-border/50 flex items-center justify-center hover:border-gold hover:bg-gold/10 transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-foreground" />
              </button>
            </div>
          </div>
        ) : (
          /* Desktop grid */
          <div className="space-y-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                {/* Main card */}
                <div 
                  onClick={() => setExpandedId(expandedId === study.id ? null : study.id)}
                  className="relative cursor-pointer border border-border/30 hover:border-gold/50 transition-all duration-500 overflow-hidden"
                >
                  <div className="grid md:grid-cols-12 gap-0">
                    {/* Image */}
                    <div className="md:col-span-4 lg:col-span-3 relative h-64 md:h-auto">
                      <img
                        src={study.image}
                        alt={study.client}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-background/40 group-hover:bg-background/20 transition-colors duration-500" />
                    </div>

                    {/* Content */}
                    <div className="md:col-span-8 lg:col-span-9 p-6 md:p-8 lg:p-10 flex flex-col justify-between">
                      <div>
                        {/* Top row */}
                        <div className="flex items-start justify-between mb-6">
                          <div>
                            <span className="text-xs uppercase tracking-widest text-gold font-bold block mb-2">
                              {study.industry}
                            </span>
                            <h3 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold uppercase tracking-tight text-foreground group-hover:text-gold transition-colors duration-300">
                              {study.client}
                            </h3>
                          </div>
                          <motion.div
                            animate={{ rotate: expandedId === study.id ? 45 : 0 }}
                            className="w-12 h-12 rounded-full border-2 border-foreground/30 group-hover:border-gold group-hover:bg-gold flex items-center justify-center transition-all duration-300 flex-shrink-0"
                          >
                            <ArrowUpRight className="w-5 h-5 text-foreground/50 group-hover:text-background transition-colors duration-300" />
                          </motion.div>
                        </div>

                        {/* Challenge preview */}
                        <p className="text-muted-foreground text-sm md:text-base mb-6 line-clamp-2">
                          {study.challenge}
                        </p>
                      </div>

                      {/* Stats row */}
                      <div className="flex flex-wrap gap-8 md:gap-12">
                        <div>
                          <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-1">
                            Result
                          </span>
                          <span className="text-2xl md:text-3xl font-display font-bold text-gradient-gold">
                            {study.result}
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-1">
                            Revenue Generated
                          </span>
                          <span className="text-2xl md:text-3xl font-display font-bold text-foreground">
                            {study.revenue}
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-1">
                            Timeline
                          </span>
                          <span className="text-2xl md:text-3xl font-display font-bold text-foreground">
                            {study.timeline}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expanded detail panel */}
                <motion.div
                  initial={false}
                  animate={{ 
                    height: expandedId === study.id ? "auto" : 0,
                    opacity: expandedId === study.id ? 1 : 0
                  }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="border border-t-0 border-gold/30 bg-charcoal-light p-6 md:p-10">
                    {/* Challenge & Solution */}
                    <div className="grid md:grid-cols-2 gap-8 mb-10">
                      <div>
                        <h4 className="text-xs uppercase tracking-widest text-gold font-bold mb-3">
                          The Challenge
                        </h4>
                        <p className="text-foreground/80 leading-relaxed">
                          {study.challenge}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-xs uppercase tracking-widest text-gold font-bold mb-3">
                          Our Solution
                        </h4>
                        <p className="text-foreground/80 leading-relaxed">
                          {study.solution}
                        </p>
                      </div>
                    </div>

                    {/* Metrics breakdown */}
                    <div className="mb-10">
                      <h4 className="text-xs uppercase tracking-widest text-gold font-bold mb-6">
                        Key Metrics Breakdown
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {study.metrics.map((metric, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-background/50 border border-border/30 p-4 md:p-5"
                          >
                            <div className="flex items-center gap-2 mb-3">
                              <metric.icon className="w-4 h-4 text-gold" />
                              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                                {metric.label}
                              </span>
                            </div>
                            <div className="flex items-end gap-3">
                              <div>
                                <span className="text-xs text-muted-foreground block">Before</span>
                                <span className="text-lg font-display text-foreground/50 line-through">
                                  {metric.before}
                                </span>
                              </div>
                              <div className="text-gold">→</div>
                              <div>
                                <span className="text-xs text-gold block">After</span>
                                <span className="text-xl font-display font-bold text-gradient-gold">
                                  {metric.after}
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Testimonial */}
                    <div className="border-l-2 border-gold pl-6">
                      <p className="text-lg md:text-xl font-display italic text-foreground/90 mb-3">
                        "{study.testimonial}"
                      </p>
                      <span className="text-sm text-gold font-medium">
                        — {study.testimonialAuthor}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 md:mt-20 text-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-4 text-xl md:text-3xl font-display font-bold uppercase tracking-tight text-foreground hover:text-gold transition-colors group"
          >
            Become our next success story
            <ArrowUpRight className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudies;
