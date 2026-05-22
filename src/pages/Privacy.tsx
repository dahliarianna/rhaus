import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const sections = [
  {
    num: "01",
    title: "Information We Collect",
    body: (
      <div className="space-y-3">
        <p>
          <strong className="text-foreground/80">Personal Information:</strong> When you fill out a contact form on our website, we collect your name and email address so we can respond to your inquiry.
        </p>
        <p>
          <strong className="text-foreground/80">Usage Data:</strong> We automatically collect certain information about how you interact with our website, including pages visited, time spent on the site, browser type, and device information. This is collected through cookies and analytics tools.
        </p>
      </div>
    ),
  },
  {
    num: "02",
    title: "How We Use Your Information",
    body: (
      <ul className="space-y-2">
        {[
          "Respond to your inquiries and communicate with you about our services",
          "Improve and optimize our website's performance and user experience",
          "Understand how visitors interact with our site through aggregated analytics data",
        ].map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span className="text-primary mt-0.5 shrink-0">—</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    num: "03",
    title: "Cookies",
    body: (
      <p>
        Our website uses cookies — small text files stored on your device — to analyze site traffic and enhance your browsing experience. You can instruct your browser to refuse cookies or alert you when cookies are being sent. Please note that some parts of the site may not function properly without cookies.
      </p>
    ),
  },
  {
    num: "04",
    title: "Data Sharing",
    body: (
      <p>
        We do not sell, trade, or transfer your personal information to any third parties. Your data stays with us and is used solely for the purposes described in this policy.
      </p>
    ),
  },
  {
    num: "05",
    title: "Data Security",
    body: (
      <p>
        We take reasonable precautions to protect your information from unauthorized access, disclosure, or misuse. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
      </p>
    ),
  },
  {
    num: "06",
    title: "Third-Party Links",
    body: (
      <p>
        Our website may contain links to external websites. We are not responsible for the privacy practices of those sites and encourage you to review their policies before submitting any personal information.
      </p>
    ),
  },
  {
    num: "07",
    title: "Your Rights",
    body: (
      <div className="space-y-3">
        <p>You have the right to:</p>
        <ul className="space-y-2">
          {[
            "Request access to the personal information we hold about you",
            "Request that we correct or delete your personal information",
            "Opt out of future communications from us at any time",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="text-primary mt-0.5 shrink-0">—</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>To exercise any of these rights, please contact us at the email below.</p>
      </div>
    ),
  },
  {
    num: "08",
    title: "Changes to This Policy",
    body: (
      <p>
        We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated date. We encourage you to review this policy periodically.
      </p>
    ),
  },
  {
    num: "09",
    title: "Contact Us",
    body: (
      <p>
        If you have any questions about this Privacy Policy, please contact us at{" "}
        <a href="mailto:support@revenhaus.co" className="text-primary hover:underline">
          support@revenhaus.co
        </a>
        .
      </p>
    ),
  },
];

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Privacy Policy | Revenhaus"
        description="How Revenhaus collects, uses, and protects your information when you visit our site or contact us."
        path="/privacy"
      />
      <Navbar />


      <article className="pt-32 md:pt-40 pb-20">
        <div className="container mx-auto px-5 md:px-6 max-w-4xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono-display text-xs lowercase tracking-spaced text-foreground/60 hover:text-primary mb-10 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> back to home
          </Link>

          <div className="flex items-center gap-3 mb-6 font-mono-display text-xs lowercase tracking-spaced text-foreground/60">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span>[ legal ]</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-[14vw] sm:text-[10vw] lg:text-[6vw] leading-[0.95] lowercase text-foreground tracking-tight mb-4"
          >
            privacy <em className="italic text-primary">policy</em>
          </motion.h1>

          <p className="font-mono-display text-xs lowercase tracking-spaced text-foreground/40 mb-16">
            last updated: may 21, 2026
          </p>

          {/* Intro */}
          <p className="text-base md:text-lg text-foreground/70 leading-relaxed border-b border-foreground/10 pb-10 mb-2">
            At Revenhaus, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit{" "}
            <span className="text-foreground">revenhaus.co</span>.
          </p>

          {/* Sections */}
          <div className="divide-y divide-foreground/10">
            {sections.map((s) => (
              <div key={s.num} className="py-8 flex gap-8">
                <span className="font-mono-display text-xs tracking-spaced text-foreground/30 pt-1 shrink-0 w-6">
                  {s.num}
                </span>
                <div className="space-y-4 flex-1">
                  <h2 className="font-display text-xl md:text-2xl lowercase text-foreground">
                    {s.title}
                  </h2>
                  <div className="text-sm md:text-base text-foreground/60 leading-relaxed">
                    {s.body}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default Privacy;
