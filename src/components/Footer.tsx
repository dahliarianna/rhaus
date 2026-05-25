import { useState } from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  const scrollTo = (id: string) => {
    if (window.location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/#${id}`;
    }
  };

  const whoWeServe = [
    "Consumer Goods",
    "Entertainment",
    "Financial Services",
    "Healthcare",
    "Legal",
    "Nonprofit",
    "SaaS & Startups",
    "Luxury Beauty",
    "Home Services",
    "Medical Aesthetics",
    "Premium Dental",
    "Exotic Auto",
    "Hospitality",
    "Real Estate",
  ];

  const services = [
    { label: "Media Ads", id: "services" },
    { label: "Social Media", id: "services" },
    { label: "SEO & Content", id: "services" },
    { label: "Web Design", id: "services" },
    { label: "Brand Strategy", id: "services" },
    { label: "Video & Production", id: "services" },
    { label: "Growth Analytics", id: "services" },
    { label: "Marketing Ops", id: "services" },
    { label: "Consulting", id: "services" },
    { label: "Financing", id: "services" },
    { label: "PR & Influence", id: "services" },
    { label: "Full Service", id: "services" },
  ];

  const company = [
    { label: "About Us", id: "about" },
    { label: "Services", id: "services" },
    { label: "Results", id: "case-studies" },
    { label: "Revenhaus Connect", href: "/connect" },
    { label: "Contact", id: "contact" },
    { label: "Careers", href: "#contact" },
  ];

  const resources: { label: string; id?: string; href?: string }[] = [
    // { label: "Insights", href: "/forum" },
    { label: "Case Studies", id: "case-studies" },
    { label: "FAQ", id: "faq" },
    { label: "Process", id: "process" },
    { label: "Testimonials", id: "testimonials" },
  ];


  return (
    <footer className="bg-foreground text-background pt-20 pb-10">
      <div className="container mx-auto px-6">
        {/* CTA header */}
        {/* <div className="mb-16">
          <div className="flex items-center gap-2 mb-8">
            <span className="w-3 h-3 rounded-full bg-primary" />
            <span className="font-display text-3xl lowercase">revenhaus</span>
          </div>
          <h3 className="font-display text-5xl md:text-7xl lowercase leading-[0.95] mb-8">
            ready to <em className="italic text-primary">illuminate</em>
            <br />
            your brand?
          </h3>
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("contact");
            }}
            className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-4 rounded-full lowercase text-sm hover:bg-background hover:text-foreground transition-colors"
          >
            get started
            <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
          </a>
        </div> */}

        {/* Multi-column link grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 mb-20">
          {/* Who We Serve */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <h4 className="font-mono-display text-xs lowercase tracking-spaced text-background/60 mb-5">
              [ who we serve ]
            </h4>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {whoWeServe.map((item) => (
                <li key={item} className="lowercase text-background/80 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-mono-display text-xs lowercase tracking-spaced text-background/60 mb-5">
              [ services ]
            </h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.label}>
                  <button
                    onClick={() => scrollTo(s.id)}
                    className="lowercase text-background/80 hover:text-primary transition-colors text-sm"
                  >
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-mono-display text-xs lowercase tracking-spaced text-background/60 mb-5">
              [ company ]
            </h4>
            <ul className="space-y-2.5">
              {company.map((c) => (
                <li key={c.label}>
                  {c.id ? (
                    <button
                      onClick={() => scrollTo(c.id)}
                      className="lowercase text-background/80 hover:text-primary transition-colors text-sm"
                    >
                      {c.label}
                    </button>
                  ) : c.href?.startsWith("/") ? (
                    <Link
                      to={c.href}
                      className="lowercase text-background/80 hover:text-primary transition-colors text-sm"
                    >
                      {c.label}
                    </Link>
                  ) : (
                    <a
                      href={c.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo("contact");
                      }}
                      className="lowercase text-background/80 hover:text-primary transition-colors text-sm"
                    >
                      {c.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-mono-display text-xs lowercase tracking-spaced text-background/60 mb-5">
              [ resources ]
            </h4>
            <ul className="space-y-2.5">
              {resources.map((r) => (
                <li key={r.label}>
                  {r.href ? (
                    <Link
                      to={r.href}
                      className="lowercase text-background/80 hover:text-primary transition-colors text-sm"
                    >
                      {r.label}
                    </Link>
                  ) : (
                    <button
                      onClick={() => scrollTo(r.id!)}
                      className="lowercase text-background/80 hover:text-primary transition-colors text-sm"
                    >
                      {r.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-mono-display text-xs lowercase tracking-spaced text-background/60 mb-5">
              [ contact ]
            </h4>
            <ul className="space-y-2.5 text-background/80 lowercase text-sm mb-6">
              <li>support@revenhaus.co</li>
              <li>+1 (281) 236-2660</li>
              <li>houston, tx</li>
            </ul>
            {/* <h4 className="font-mono-display text-xs lowercase tracking-spaced text-background/60 mb-3">
              [ follow ]
            </h4>
            <div className="flex gap-3">
              {[Linkedin, Instagram, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-background/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div> */}
          </div>
        </div>



        {/* Giant wordmark — scrolling */}
        <div className="border-t border-background/15 pt-10">
          <div className="overflow-hidden">
            <div
              className="flex whitespace-nowrap animate-[marquee_30s_linear_infinite] font-display text-[22vw] leading-none lowercase tracking-tighter text-background/95"
              style={{ willChange: "transform" }}
            >
              <span className="pr-[0.15em]">revenhaus<span className="text-primary">.</span></span>
              <span className="pr-[0.15em]">revenhaus<span className="text-primary">.</span></span>
              <span className="pr-[0.15em]">revenhaus<span className="text-primary">.</span></span>
              <span className="pr-[0.15em]">revenhaus<span className="text-primary">.</span></span>
            </div>
          </div>
        </div>

        {/* Privacy Policy */}
        {showPrivacy && (
          <div className="mb-10 border border-background/15 rounded-2xl overflow-hidden">
            {/* Header */}
            <div className="border-b border-background/15 px-8 py-6 flex items-center justify-between">
              <div>
                <div className="font-mono-display text-xs lowercase tracking-spaced text-background/50 mb-1">
                  [ legal ]
                </div>
                <h4 className="font-display text-2xl md:text-3xl lowercase text-background">
                  privacy policy
                </h4>
              </div>
              <span className="font-mono-display text-xs lowercase tracking-spaced text-background/40">
                last updated may 21, 2026
              </span>
            </div>

            {/* Intro */}
            <div className="px-8 py-6 border-b border-background/10 text-background/60 text-sm leading-relaxed">
              At Revenhaus, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit revenhaus.co.
            </div>

            {/* Sections */}
            <div className="divide-y divide-background/10">
              {[
                {
                  num: "01",
                  title: "Information We Collect",
                  body: (
                    <div className="space-y-2">
                      <p><strong className="text-background/80">Personal Information:</strong> When you fill out a contact form, we collect your name and email address so we can respond to your inquiry.</p>
                      <p><strong className="text-background/80">Usage Data:</strong> We automatically collect information about how you interact with our website — pages visited, time on site, browser type, and device info — via cookies and analytics tools.</p>
                    </div>
                  ),
                },
                {
                  num: "02",
                  title: "How We Use Your Information",
                  body: (
                    <ul className="space-y-1.5 pl-4">
                      {[
                        "Respond to your inquiries and communicate about our services",
                        "Improve and optimize our website's performance and user experience",
                        "Understand how visitors interact with our site through aggregated analytics",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-primary mt-0.5">—</span>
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
                    <p>Our website uses cookies — small text files stored on your device — to analyze site traffic and enhance your browsing experience. You can instruct your browser to refuse cookies, though some parts of the site may not function properly without them.</p>
                  ),
                },
                {
                  num: "04",
                  title: "Data Sharing",
                  body: (
                    <p>We do not sell, trade, or transfer your personal information to any third parties. Your data stays with us and is used solely for the purposes described in this policy.</p>
                  ),
                },
                {
                  num: "05",
                  title: "Data Security",
                  body: (
                    <p>We take reasonable precautions to protect your information from unauthorized access, disclosure, or misuse. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.</p>
                  ),
                },
                {
                  num: "06",
                  title: "Third-Party Links",
                  body: (
                    <p>Our website may contain links to external websites. We are not responsible for the privacy practices of those sites and encourage you to review their policies before submitting any personal information.</p>
                  ),
                },
                {
                  num: "07",
                  title: "Your Rights",
                  body: (
                    <ul className="space-y-1.5 pl-4">
                      {[
                        "Request access to the personal information we hold about you",
                        "Request that we correct or delete your personal information",
                        "Opt out of future communications from us at any time",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-primary mt-0.5">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ),
                },
                {
                  num: "08",
                  title: "Changes to This Policy",
                  body: (
                    <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated date. We encourage you to review this policy periodically.</p>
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
                      </a>.
                    </p>
                  ),
                },
              ].map((section) => (
                <div key={section.num} className="px-8 py-5">
                  <div className="flex gap-6">
                    <span className="font-mono-display text-xs tracking-spaced text-background/30 pt-0.5 shrink-0">
                      {section.num}
                    </span>
                    <div className="space-y-3">
                      <h5 className="font-display text-base lowercase text-background">
                        {section.title}
                      </h5>
                      <div className="text-sm text-background/60 leading-relaxed">
                        {section.body}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Terms & Conditions */}
        {showTerms && (
          <div className="mb-10 border border-background/15 rounded-2xl overflow-hidden">
            {/* Header */}
            <div className="border-b border-background/15 px-8 py-6 flex items-center justify-between">
              <div>
                <div className="font-mono-display text-xs lowercase tracking-spaced text-background/50 mb-1">
                  [ legal ]
                </div>
                <h4 className="font-display text-2xl md:text-3xl lowercase text-background">
                  terms & conditions
                </h4>
              </div>
              <span className="font-mono-display text-xs lowercase tracking-spaced text-background/40">
                effective may 2025
              </span>
            </div>

            {/* Intro */}
            <div className="px-8 py-6 border-b border-background/10 text-background/60 text-sm leading-relaxed">
              Please read these Terms and Conditions carefully before engaging our services. By signing a service
              agreement, submitting payment, or otherwise accessing our services, you acknowledge that you have
              read, understood, and agree to be bound by these Terms in their entirety.
            </div>

            {/* Sections */}
            <div className="divide-y divide-background/10">
              {[
                {
                  num: "01",
                  title: "Definitions",
                  body: (
                    <p>
                      <strong className="text-background/80">"Company"</strong> refers to Revenhaus, its owners, employees, contractors, and assigns.{" "}
                      <strong className="text-background/80">"Client"</strong> refers to any individual, business, or entity that engages the Company for services.{" "}
                      <strong className="text-background/80">"Services"</strong> means all social media marketing, content creation, advertising management, strategy consulting, analytics reporting, and related digital marketing activities.{" "}
                      <strong className="text-background/80">"Agreement"</strong> means these Terms together with any signed service proposal or statement of work.
                    </p>
                  ),
                },
                {
                  num: "02",
                  title: "Scope of Services",
                  body: (
                    <p>
                      The Company provides social media marketing services including, but not limited to: account setup and optimization, content creation and scheduling, paid advertising campaign management, community management, influencer outreach, analytics and performance reporting, and strategic consulting.
                      The specific deliverables, platforms, and timelines applicable to each Client will be set out in a separate service proposal or statement of work. The Company reserves the right to modify its service offerings at any time with reasonable notice to the Client.
                    </p>
                  ),
                },
                {
                  num: "03",
                  title: "No Guarantee of Results",
                  highlight: true,
                  body: (
                    <div className="space-y-3">
                      <p className="text-primary/90 font-mono-display text-xs tracking-spaced uppercase">Important Notice — Please Read Carefully</p>
                      <p>
                        Social media marketing involves inherent unpredictability. The Company makes no guarantee, warranty, or representation — express or implied — regarding specific outcomes, including but not limited to: follower growth, engagement rates, website traffic, lead generation, conversions, sales revenue, return on advertising spend (ROAS), or any other performance metric.
                      </p>
                      <p>
                        Results depend on numerous factors outside the Company's control, including platform algorithm changes, market conditions, industry competition, Client product or service quality, audience responsiveness, budget levels, and broader economic conditions. Past performance achieved for other clients does not guarantee similar results.
                      </p>
                    </div>
                  ),
                },
                {
                  num: "04",
                  title: "90-Day Performance Guarantee",
                  body: (
                    <div className="space-y-3">
                      <p>
                        Notwithstanding Section 3, the Company offers a conditional performance guarantee to eligible Clients who have completed a minimum continuous engagement of ninety (90) calendar days. If measurable improvement in agreed KPIs has not occurred, the Company will, at its sole discretion, provide one or more of the following:
                      </p>
                      <ul className="space-y-1.5 pl-4">
                        {[
                          "A complimentary additional 30-day service period at no charge",
                          "A revised strategy and campaign overhaul at no additional cost",
                          "A partial service credit applied toward future invoices",
                        ].map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-primary mt-0.5">—</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="font-mono-display text-xs tracking-spaced text-background/50 uppercase">Eligibility Requirements</p>
                      <p>
                        To qualify, the Client must: (a) have been continuously enrolled for no fewer than 90 consecutive days; (b) have paid all invoices in full and on time; (c) have provided timely access to all required accounts and assets; (d) have approved content within agreed turnaround times; and (e) not have materially altered the agreed service scope.
                      </p>
                      <p className="font-mono-display text-xs tracking-spaced text-background/50 uppercase">Claim Process</p>
                      <p>
                        To invoke this guarantee, the Client must submit a written request within fourteen (14) days of completing the 90-day period, accompanied by documentation of agreed KPIs and actual performance data. Claims submitted outside this window will not be considered.
                      </p>
                    </div>
                  ),
                },
                {
                  num: "05",
                  title: "Fees and Payment",
                  body: (
                    <p>
                      Fees are set out in the applicable service proposal. Unless otherwise agreed in writing, invoices are due within fourteen (14) days of issuance. The Company reserves the right to suspend or terminate services in the event of non-payment. All fees are non-refundable except as expressly stated in these Terms. Advertising spend budgets paid to third-party platforms are separate from the Company's management fees. The Company reserves the right to adjust pricing with thirty (30) days' written notice.
                    </p>
                  ),
                },
                {
                  num: "06",
                  title: "Client Responsibilities",
                  body: (
                    <p>
                      The Client agrees to: (a) provide accurate and complete information about their business; (b) grant timely access to all required accounts; (c) review and approve content within specified timeframes; (d) ensure all materials provided do not infringe third-party intellectual property rights; and (e) comply with all applicable laws and platform policies. Delays caused by the Client's failure to provide timely approvals or materials do not constitute a breach by the Company and do not entitle the Client to a refund or service credit.
                    </p>
                  ),
                },
                {
                  num: "07",
                  title: "Intellectual Property",
                  body: (
                    <p>
                      Upon receipt of full payment, the Client is granted a non-exclusive, royalty-free license to use content created by the Company for the Client's social media channels. The Company retains the right to display such content in its portfolio and marketing materials. Pre-existing intellectual property belonging to either party remains the sole property of that party.
                    </p>
                  ),
                },
                {
                  num: "08",
                  title: "Confidentiality",
                  body: (
                    <p>
                      Both parties agree to keep confidential any proprietary or sensitive information disclosed during the engagement, including business strategies, financial data, customer data, and campaign performance data. This obligation survives termination of the Agreement. The Company may share aggregated, anonymized performance data for benchmarking purposes, provided no Client-identifying information is disclosed.
                    </p>
                  ),
                },
                {
                  num: "09",
                  title: "Limitation of Liability",
                  body: (
                    <p>
                      To the maximum extent permitted by applicable law, the Company's total cumulative liability shall not exceed the total fees paid by the Client in the three (3) months immediately preceding the claim. In no event shall the Company be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, revenue, business, or data.
                    </p>
                  ),
                },
                {
                  num: "10",
                  title: "Term and Termination",
                  body: (
                    <p>
                      These Terms remain in effect for the duration of the service agreement. Either party may terminate with thirty (30) days' written notice. The Company may terminate immediately upon material breach by the Client, including non-payment. Upon termination, the Client remains liable for all fees due up to the effective termination date.
                    </p>
                  ),
                },
                {
                  num: "11",
                  title: "Governing Law and Disputes",
                  body: (
                    <p>
                      These Terms shall be governed by the laws of the jurisdiction in which the Company is registered. Any disputes shall first be subject to good-faith negotiation. If unresolved within thirty (30) days, either party may seek resolution through binding arbitration or courts of competent jurisdiction.
                    </p>
                  ),
                },
                {
                  num: "12",
                  title: "Amendments",
                  body: (
                    <p>
                      The Company reserves the right to update these Terms at any time. Clients will be notified of material changes at least fourteen (14) days prior to the changes taking effect. Continued use of services following notification constitutes acceptance of the revised Terms.
                    </p>
                  ),
                },
              ].map((section) => (
                <div
                  key={section.num}
                  className={`px-8 py-5 ${section.highlight ? "bg-primary/5" : ""}`}
                >
                  <div className="flex gap-6">
                    <span className="font-mono-display text-xs tracking-spaced text-background/30 pt-0.5 shrink-0">
                      {section.num}
                    </span>
                    <div className="space-y-3">
                      <h5 className="font-display text-base lowercase text-background">
                        {section.title}
                      </h5>
                      <div className="text-sm text-background/60 leading-relaxed">
                        {section.body}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Acceptance footer */}
            <div className="border-t border-background/15 px-8 py-6 bg-background/5">
              <p className="font-mono-display text-xs lowercase tracking-spaced text-background/50 leading-relaxed">
                [ acceptance ] — By engaging the Company's services — whether by signing a service proposal, submitting payment, or providing written or electronic consent — the Client confirms that they have read, understood, and agree to be bound by these Terms and Conditions in full. For questions, please contact{" "}
                <a href="mailto:support@revenhaus.co" className="text-primary hover:underline">
                  support@revenhaus.co
                </a>{" "}
                before commencing services.
              </p>
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono-display lowercase tracking-spaced text-background/50">
          <span>© {year} revenhaus. all rights reserved.</span>
          <div className="flex gap-6">
            <button
              onClick={() => { setShowPrivacy(!showPrivacy); setShowTerms(false); }}
              className="hover:text-background lowercase"
            >
              {showPrivacy ? "close privacy" : "privacy"}
            </button>
            <button
              onClick={() => { setShowTerms(!showTerms); setShowPrivacy(false); }}
              className="hover:text-background lowercase"
            >
              {showTerms ? "close terms" : "terms"}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
