import { motion } from "framer-motion";
import { Linkedin, Twitter, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

const teamMembers = [
  {
    name: "Marcus Chen",
    role: "Founder & CEO",
    expertise: "Brand Strategy",
    experience: "15+ years",
    bio: "Former CMO at Fortune 500 companies. Led campaigns generating over $200M in revenue.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Sarah Mitchell",
    role: "Creative Director",
    expertise: "Visual Identity",
    experience: "12+ years",
    bio: "Award-winning designer with work featured in Cannes Lions. Specializes in luxury brands.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "David Park",
    role: "Head of Growth",
    expertise: "Performance Marketing",
    experience: "10+ years",
    bio: "Scaled multiple startups from 0 to 8-figure revenue. Expert in paid media and conversion optimization.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Elena Rodriguez",
    role: "Strategy Lead",
    expertise: "Market Research",
    experience: "8+ years",
    bio: "Former McKinsey consultant. Developed go-to-market strategies for 50+ brands across industries.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
    linkedin: "#",
    twitter: "#",
  },
];

const TeamMemberCard = ({ member }: { member: typeof teamMembers[0] }) => (
  <div className="group h-full">
    {/* Image container */}
    <div className="relative mb-4 md:mb-6 overflow-hidden">
      <div className="aspect-[3/4] bg-muted">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
        />
      </div>
      
      {/* Overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Social links */}
      <div className="absolute bottom-4 left-4 right-4 flex gap-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
        <a
          href={member.linkedin}
          className="w-10 h-10 rounded-full bg-foreground/10 backdrop-blur-sm flex items-center justify-center hover:bg-gold/20 transition-colors"
        >
          <Linkedin className="w-4 h-4 text-foreground" />
        </a>
        <a
          href={member.twitter}
          className="w-10 h-10 rounded-full bg-foreground/10 backdrop-blur-sm flex items-center justify-center hover:bg-gold/20 transition-colors"
        >
          <Twitter className="w-4 h-4 text-foreground" />
        </a>
      </div>

      {/* Experience badge */}
      <div className="absolute top-4 right-4 px-3 py-1 bg-gold/90 backdrop-blur-sm">
        <span className="text-xs font-medium text-background uppercase tracking-wide">
          {member.experience}
        </span>
      </div>
    </div>

    {/* Content */}
    <div className="space-y-2 md:space-y-3">
      <div className="flex items-center gap-2">
        <span className="text-xs uppercase tracking-widest text-gold">
          {member.expertise}
        </span>
      </div>
      
      <h3 className="text-lg md:text-xl font-display font-medium group-hover:text-gold transition-colors">
        {member.name}
      </h3>
      
      <p className="text-sm text-muted-foreground uppercase tracking-wider">
        {member.role}
      </p>
      
      <p className="text-sm text-muted-foreground font-body leading-relaxed pt-2 border-t border-border/50">
        {member.bio}
      </p>
    </div>
  </div>
);

const Team = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const isMobile = useIsMobile();

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % teamMembers.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + teamMembers.length) % teamMembers.length);
  };

  return (
    <section id="team" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/3 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="grid md:grid-cols-12 gap-6 md:gap-8 mb-12 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-4"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">
              Our Team
            </span>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="md:col-span-8"
          >
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-medium leading-tight mb-4 md:mb-6">
              Experts who deliver{" "}
              <span className="text-gradient-gold italic">exceptional</span> results
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl font-body">
              A curated team of industry veterans with proven track records. 
              Every member brings specialized expertise to elevate your brand.
            </p>
          </motion.div>
        </div>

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
                {teamMembers.map((member, index) => (
                  <motion.div
                    key={member.name}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="w-full flex-shrink-0 px-4"
                  >
                    <TeamMemberCard member={member} />
                  </motion.div>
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
                {teamMembers.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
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
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <TeamMemberCard member={member} />
              </motion.div>
            ))}
          </div>
        )}

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 md:mt-24 pt-8 md:pt-12 border-t border-border/30"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { value: "45+", label: "Combined Years" },
              { value: "200+", label: "Projects Delivered" },
              { value: "12", label: "Industry Awards" },
              { value: "98%", label: "Client Retention" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="text-center md:text-left"
              >
                <div className="text-2xl md:text-4xl font-display font-medium text-foreground mb-1 md:mb-2">
                  {stat.value}
                </div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Team;
