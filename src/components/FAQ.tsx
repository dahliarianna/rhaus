import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
    <section id="faq" className="py-20 md:py-32 bg-charcoal-light">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold uppercase tracking-widest text-sm font-medium">
            Got Questions?
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6">
            Frequently Asked <span className="text-gradient-gold">Questions</span>
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg">
            Find answers to common questions about our services, process, and how we can help elevate your brand.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <AccordionItem 
                  value={`item-${index}`}
                  className="bg-charcoal border border-gold/20 rounded-lg px-6 overflow-hidden hover:border-gold/40 transition-colors"
                >
                  <AccordionTrigger className="text-left text-lg font-medium hover:text-gold hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-foreground/70 pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-foreground/60">
            Still have questions?{" "}
            <a href="#contact" className="text-gold hover:text-gold-light transition-colors underline underline-offset-4">
              Get in touch
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
