import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowUpRight } from "lucide-react";

const faqs = [
  {
    question: "What services does Brand Precision offer?",
    answer: "We offer comprehensive branding solutions including brand strategy, visual identity design, brand messaging, digital marketing, and brand guidelines development. Our services are tailored to meet the unique needs of each client."
  },
  {
    question: "How long does a typical branding project take?",
    answer: "Project timelines vary based on scope and complexity. A basic brand identity project typically takes 4-6 weeks, while a comprehensive brand strategy and design project can take 8-12 weeks. We'll provide a detailed timeline during our initial consultation."
  },
  {
    question: "What is your pricing structure?",
    answer: "We offer flexible pricing based on project scope. We provide detailed proposals after our discovery call to ensure transparency. Our packages range from focused identity projects to full-scale brand transformations."
  },
  {
    question: "Do you work with startups or only established businesses?",
    answer: "We work with businesses at all stages—from early-stage startups looking to establish their brand identity to established companies seeking a brand refresh or repositioning. Every brand has a story worth telling."
  },
  {
    question: "What makes Brand Precision different from other agencies?",
    answer: "Our approach combines strategic thinking with creative excellence. We don't just design logos—we build brands that resonate. Our collaborative process ensures your vision is at the heart of everything we create."
  },
  {
    question: "Do you offer ongoing brand support after the project?",
    answer: "Yes! We offer retainer packages for ongoing brand management, including design support, brand consulting, and marketing materials. Many of our clients partner with us long-term to maintain brand consistency."
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-32 bg-charcoal relative overflow-hidden">
      {/* Giant background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="text-[30vw] font-display font-bold text-foreground/[0.02] uppercase tracking-tighter select-none">
          FAQ
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <span className="text-gold text-sm font-bold tracking-[0.3em] uppercase block mb-4">
            [FAQ]
          </span>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold uppercase tracking-tighter">
            Got
            <span className="text-gradient-gold"> questions?</span>
          </h2>
        </motion.div>

        {/* FAQ accordion - brutalist style */}
        <div className="max-w-4xl">
          <Accordion type="single" collapsible className="space-y-0">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <AccordionItem 
                  value={`item-${index}`}
                  className="border-t border-border/30 first:border-t-0 overflow-hidden group"
                >
                  <AccordionTrigger className="text-left text-xl md:text-2xl font-display font-bold uppercase tracking-tight hover:text-gold hover:no-underline py-8 group-hover:pl-4 transition-all duration-300">
                    <span className="flex items-center gap-4">
                      <span className="text-gold/50 text-sm font-normal">{String(index + 1).padStart(2, '0')}</span>
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-lg pb-8 pl-12 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
          {/* Bottom border */}
          <div className="border-t border-border/30" />
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16"
        >
          <a 
            href="#contact" 
            className="group inline-flex items-center gap-4 text-xl font-display font-bold uppercase tracking-tight text-foreground hover:text-gold transition-colors"
          >
            Still have questions? Get in touch
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
