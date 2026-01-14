import { motion } from "framer-motion";
import { TrendingUp, Target, Zap, DollarSign, ArrowRight } from "lucide-react";

const caseStudies = [
  {
    id: 1,
    client: "LuxeFinance Co.",
    industry: "Financial Services",
    challenge: "Struggling to acquire high-net-worth clients through digital channels with a $50k monthly ad budget yielding minimal returns.",
    strategy: [
      "Implemented precision audience targeting using wealth indicators",
      "Created authority-driven content positioning",
      "Launched multi-touch attribution campaigns",
      "Developed exclusive lead magnet funnels"
    ],
    results: {
      roas: "5.2x",
      leads: "+340%",
      cac: "-62%",
      revenue: "$2.4M"
    },
    timeline: "6 months",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
  },
  {
    id: 2,
    client: "Elite Properties Group",
    industry: "Luxury Real Estate",
    challenge: "Needed to sell $50M+ properties in a competitive market with traditional marketing methods failing to reach ultra-high-net-worth buyers.",
    strategy: [
      "Developed exclusive invitation-only virtual tours",
      "Partnered with private wealth managers for referrals",
      "Created cinematic property storytelling content",
      "Implemented geo-targeted campaigns in affluent areas"
    ],
    results: {
      roas: "8.7x",
      leads: "+180%",
      cac: "-45%",
      revenue: "$18M"
    },
    timeline: "4 months",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop"
  },
  {
    id: 3,
    client: "Premier Medical Aesthetics",
    industry: "Healthcare & Beauty",
    challenge: "High-end med spa struggling to differentiate from competitors and attract clientele willing to invest $10k+ in treatments.",
    strategy: [
      "Built thought leadership through educational content",
      "Developed before/after case study campaigns",
      "Created VIP membership acquisition funnels",
      "Implemented retargeting with social proof"
    ],
    results: {
      roas: "4.8x",
      leads: "+520%",
      cac: "-58%",
      revenue: "$1.8M"
    },
    timeline: "5 months",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=400&fit=crop"
  }
];

const CaseStudies = () => {
  return (
    <section id="case-studies" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-display text-sm tracking-widest uppercase mb-4 block">
            Proven Results
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Case Studies
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real results from real clients. See how we've transformed businesses 
            with our precision marketing strategies.
          </p>
        </motion.div>

        <div className="space-y-16">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 60, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 60
              }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ scale: 1.01, transition: { duration: 0.3 } }}
              className="bg-card border border-border rounded-2xl overflow-hidden"
            >
              <div className={`grid lg:grid-cols-2 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Image Section */}
                <div className={`relative h-64 lg:h-auto ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img
                    src={study.image}
                    alt={study.client}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-background/20" />
                  <div className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6">
                    <span className="bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {study.industry}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className={`p-6 lg:p-10 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="mb-6">
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                      {study.client}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Timeline: {study.timeline}
                    </p>
                  </div>

                  {/* Challenge */}
                  <div className="mb-6">
                    <h4 className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      The Challenge
                    </h4>
                    <p className="text-muted-foreground">
                      {study.challenge}
                    </p>
                  </div>

                  {/* Strategy */}
                  <div className="mb-6">
                    <h4 className="text-primary font-semibold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Zap className="w-4 h-4" />
                      Our Strategy
                    </h4>
                    <ul className="space-y-2">
                      {study.strategy.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-muted-foreground text-sm">
                          <ArrowRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Results Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-background/50 border border-border rounded-lg p-4 text-center">
                      <TrendingUp className="w-5 h-5 text-primary mx-auto mb-2" />
                      <div className="font-display text-2xl font-bold text-primary">
                        {study.results.roas}
                      </div>
                      <div className="text-muted-foreground text-xs uppercase tracking-wider">
                        ROAS
                      </div>
                    </div>
                    <div className="bg-background/50 border border-border rounded-lg p-4 text-center">
                      <Target className="w-5 h-5 text-green-500 mx-auto mb-2" />
                      <div className="font-display text-2xl font-bold text-green-500">
                        {study.results.leads}
                      </div>
                      <div className="text-muted-foreground text-xs uppercase tracking-wider">
                        Leads
                      </div>
                    </div>
                    <div className="bg-background/50 border border-border rounded-lg p-4 text-center">
                      <Zap className="w-5 h-5 text-blue-500 mx-auto mb-2" />
                      <div className="font-display text-2xl font-bold text-blue-500">
                        {study.results.cac}
                      </div>
                      <div className="text-muted-foreground text-xs uppercase tracking-wider">
                        CAC
                      </div>
                    </div>
                    <div className="bg-background/50 border border-border rounded-lg p-4 text-center">
                      <DollarSign className="w-5 h-5 text-primary mx-auto mb-2" />
                      <div className="font-display text-2xl font-bold text-primary">
                        {study.results.revenue}
                      </div>
                      <div className="text-muted-foreground text-xs uppercase tracking-wider">
                        Revenue
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-6">
            Ready to become our next success story?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105"
          >
            Start Your Transformation
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudies;
