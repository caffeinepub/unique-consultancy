import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  BarChart2,
  Cpu,
  DollarSign,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  TrendingUp,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitContactMessage } from "./hooks/useQueries";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Insights", href: "#insights" },
  { label: "Contact Us", href: "#contact" },
  { label: "Earthwork Tool", href: "/earthwork.html" },
];

const SERVICES = [
  {
    icon: TrendingUp,
    title: "Strategic Planning",
    desc: "Helping businesses define clear roadmaps for sustainable growth.",
  },
  {
    icon: DollarSign,
    title: "Financial Advisory",
    desc: "Expert financial guidance to maximize your business potential.",
  },
  {
    icon: BarChart2,
    title: "Market Analysis",
    desc: "Deep market insights to identify opportunities and mitigate risks.",
  },
  {
    icon: Cpu,
    title: "Digital Transformation",
    desc: "Modernizing operations with cutting-edge digital solutions.",
  },
];

const STATS = [
  { value: "15+", label: "Years Experience" },
  { value: "250+", label: "Happy Clients" },
  { value: "50+", label: "Projects Done" },
];

const FOOTER_LINKS = [
  { heading: "Company", links: ["About Us", "Our Team", "Careers", "Press"] },
  {
    heading: "Services",
    links: [
      "Strategic Planning",
      "Financial Advisory",
      "Market Analysis",
      "Digital Transformation",
    ],
  },
  {
    heading: "Resources",
    links: ["Case Studies", "Insights", "White Papers", "Webinars"],
  },
];

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const submitMutation = useSubmitContactMessage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    try {
      await submitMutation.mutateAsync(formData);
      setSubmitted(true);
      toast.success("Message sent! We'll be in touch soon.");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      toast.error("Failed to send message. Please try again.");
    }
  };

  const scrollToContact = () => {
    setMobileOpen(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen font-sans">
      <Toaster richColors />

      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded bg-accent-orange flex items-center justify-center font-black text-white text-sm">
              UC
            </div>
            <div className="leading-none">
              <div className="font-black text-lg tracking-wider">UNIQUE</div>
              <div className="text-xs tracking-[0.2em] text-white/70">
                CONSULTANCY
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                data-ocid="nav.link"
                target={l.href.startsWith("/earthwork") ? "_blank" : undefined}
                rel={
                  l.href.startsWith("/earthwork")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="text-sm text-white/80 hover:text-white transition-colors font-medium"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <Button
            data-ocid="header.primary_button"
            onClick={scrollToContact}
            className="hidden lg:flex bg-accent-orange hover:bg-accent-orange/90 text-white font-semibold rounded-full px-6"
          >
            Get a Consultation
          </Button>

          {/* Mobile toggle */}
          <button
            type="button"
            className="lg:hidden text-white"
            onClick={() => setMobileOpen((v) => !v)}
            data-ocid="nav.toggle"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="lg:hidden bg-navy border-t border-white/10 px-6 pb-4">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-sm text-white/80 hover:text-white"
              >
                {l.label}
              </a>
            ))}
            <Button
              onClick={scrollToContact}
              className="mt-3 w-full bg-accent-orange hover:bg-accent-orange/90 text-white rounded-full"
            >
              Get a Consultation
            </Button>
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative h-[70vh] min-h-[500px] flex items-center justify-center text-center"
        style={{
          backgroundImage: "url('/assets/generated/hero-bg.dim_1400x800.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/60 to-navy/80" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 max-w-4xl px-6"
        >
          <p className="text-accent-orange text-sm font-semibold tracking-[0.3em] uppercase mb-4">
            Welcome to Unique Consultancy
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tight leading-none mb-6">
            TRANSFORMING <br /> BUSINESS FUTURES
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Strategic insights and expert guidance to help your business achieve
            sustainable growth and competitive advantage.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#services">
              <Button
                data-ocid="hero.primary_button"
                className="bg-accent-orange hover:bg-accent-orange/90 text-white font-semibold rounded-full px-8 py-6 text-base"
              >
                Explore Services
              </Button>
            </a>
            <a href="#contact">
              <Button
                data-ocid="hero.secondary_button"
                variant="outline"
                className="border-white text-white bg-transparent hover:bg-white hover:text-navy font-semibold rounded-full px-8 py-6 text-base"
              >
                Contact Us
              </Button>
            </a>
          </div>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-accent-orange text-xs font-bold tracking-[0.3em] uppercase mb-3">
              SERVICES
            </p>
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-foreground">
              HOW WE HELP YOUR BUSINESS
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.title}
                data-ocid={`services.card.${i + 1}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[oklch(20%_0_0)] border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-accent-orange/10 flex items-center justify-center mb-4">
                  <s.icon className="text-accent-orange" size={22} />
                </div>
                <h3 className="font-bold text-foreground text-lg mb-2">
                  {s.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 bg-[oklch(18%_0_0)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-accent-orange text-xs font-bold tracking-[0.3em] uppercase mb-3">
                ABOUT
              </p>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-foreground mb-6">
                DRIVING INNOVATION <br /> &amp; GROWTH
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Unique Consultancy has been at the forefront of business
                transformation for over 15 years. We partner with
                forward-thinking organizations to unlock their full potential
                through strategic insight and operational excellence.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our multidisciplinary team brings together expertise across
                finance, technology, and strategy to deliver measurable outcomes
                that stand the test of time.
              </p>
              <Button
                data-ocid="about.primary_button"
                onClick={scrollToContact}
                className="bg-accent-orange hover:bg-accent-orange/90 text-white font-semibold rounded-full px-8"
              >
                Learn More
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-8"
            >
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-6 border-l-4 border-accent-orange pl-6"
                >
                  <span className="text-5xl font-black text-white">
                    {stat.value}
                  </span>
                  <span className="text-muted-foreground font-medium text-lg">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section id="case-studies" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-accent-orange text-xs font-bold tracking-[0.3em] uppercase mb-3">
              CASE STUDIES
            </p>
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-foreground">
              OUR PROVEN RESULTS
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Global Retail Expansion",
                category: "Strategic Planning",
                result: "+40% Revenue Growth",
              },
              {
                title: "FinTech Modernization",
                category: "Digital Transformation",
                result: "60% Cost Reduction",
              },
              {
                title: "Market Entry Strategy",
                category: "Market Analysis",
                result: "3 New Markets Entered",
              },
            ].map((cs, i) => (
              <motion.div
                key={cs.title}
                data-ocid={`case-studies.card.${i + 1}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-xl overflow-hidden border border-border shadow-sm"
              >
                <div className="bg-navy h-40 flex items-center justify-center">
                  <span className="text-white/20 text-6xl font-black">
                    {i + 1 < 10 ? `0${i + 1}` : i + 1}
                  </span>
                </div>
                <div className="bg-[oklch(20%_0_0)] p-6">
                  <span className="text-accent-orange text-xs font-bold tracking-wider uppercase">
                    {cs.category}
                  </span>
                  <h3 className="font-bold text-foreground text-lg mt-2 mb-3">
                    {cs.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Delivering strategic guidance that drove remarkable outcomes
                    for our client.
                  </p>
                  <div className="mt-4 pt-4 border-t border-border">
                    <span className="font-black text-accent-orange">
                      {cs.result}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INSIGHTS */}
      <section id="insights" className="py-24 bg-[oklch(18%_0_0)]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-accent-orange text-xs font-bold tracking-[0.3em] uppercase mb-3">
              INSIGHTS
            </p>
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-foreground">
              LATEST THINKING
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                date: "Mar 15, 2026",
                tag: "Strategy",
                title: "The Future of Strategic Planning in a Volatile Market",
                excerpt:
                  "How modern businesses must adapt their planning cycles to account for rapid change.",
              },
              {
                date: "Feb 28, 2026",
                tag: "Finance",
                title:
                  "Navigating Interest Rate Uncertainty for Business Growth",
                excerpt:
                  "Practical approaches for financial resilience in an era of shifting monetary policy.",
              },
              {
                date: "Feb 10, 2026",
                tag: "Technology",
                title:
                  "AI-Driven Decision Making: Opportunities for Enterprise",
                excerpt:
                  "Exploring how organizations are leveraging artificial intelligence to gain competitive edge.",
              },
            ].map((post, i) => (
              <motion.div
                key={post.title}
                data-ocid={`insights.card.${i + 1}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[oklch(20%_0_0)] rounded-xl p-6 border border-border shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-accent-orange/10 text-accent-orange text-xs font-bold px-3 py-1 rounded-full">
                    {post.tag}
                  </span>
                  <span className="text-muted-foreground text-xs">
                    {post.date}
                  </span>
                </div>
                <h3 className="font-bold text-foreground text-lg mb-2 leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {post.excerpt}
                </p>
                <button
                  type="button"
                  className="mt-4 text-accent-orange text-sm font-semibold hover:underline"
                >
                  Read More →
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-accent-orange text-xs font-bold tracking-[0.3em] uppercase mb-3">
              CONTACT
            </p>
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white">
              LET&apos;S WORK TOGETHER
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {submitted ? (
                <div
                  data-ocid="contact.success_state"
                  className="flex flex-col items-center justify-center h-full text-center py-16"
                >
                  <div className="w-16 h-16 rounded-full bg-accent-orange/20 flex items-center justify-center mb-6">
                    <span className="text-accent-orange text-3xl">✓</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Message Sent!</h3>
                  <p className="text-white/70 mb-6">
                    Thank you for reaching out. Our team will be in touch with
                    you shortly.
                  </p>
                  <Button
                    onClick={() => setSubmitted(false)}
                    className="bg-accent-orange hover:bg-accent-orange/90 text-white rounded-full px-8"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  data-ocid="contact.modal"
                  className="flex flex-col gap-4"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-white/70 text-sm mb-1 font-medium"
                    >
                      Your Name
                    </label>
                    <Input
                      id="contact-name"
                      data-ocid="contact.input"
                      placeholder="John Smith"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, name: e.target.value }))
                      }
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-accent-orange"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-white/70 text-sm mb-1 font-medium"
                    >
                      Email Address
                    </label>
                    <Input
                      id="contact-email"
                      data-ocid="contact.input"
                      type="email"
                      placeholder="john@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, email: e.target.value }))
                      }
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-accent-orange"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-white/70 text-sm mb-1 font-medium"
                    >
                      Message
                    </label>
                    <Textarea
                      id="contact-message"
                      data-ocid="contact.textarea"
                      placeholder="Tell us about your project..."
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, message: e.target.value }))
                      }
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-accent-orange resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    data-ocid="contact.submit_button"
                    disabled={submitMutation.isPending}
                    className="bg-accent-orange hover:bg-accent-orange/90 text-white font-semibold rounded-full py-6 text-base mt-2"
                  >
                    {submitMutation.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>
                </form>
              )}
            </motion.div>

            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-8 justify-center"
            >
              {[
                {
                  icon: MapPin,
                  label: "Address",
                  value:
                    "123 Business District, Financial Avenue, New York, NY 10001",
                },
                { icon: Phone, label: "Phone", value: "+1 (555) 234-5678" },
                {
                  icon: Mail,
                  label: "Email",
                  value: "hello@uniqueconsultancy.com",
                },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-lg bg-accent-orange/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="text-accent-orange" size={20} />
                  </div>
                  <div>
                    <div className="text-white/50 text-xs font-bold uppercase tracking-wider mb-1">
                      {label}
                    </div>
                    <div className="text-white font-medium">{value}</div>
                  </div>
                </div>
              ))}

              <div className="mt-4 pt-8 border-t border-white/10">
                <p className="text-white/60 text-sm leading-relaxed">
                  Our team of experts is ready to discuss your business
                  challenges and help you design a path forward. Reach out today
                  for a complimentary initial consultation.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded bg-accent-orange flex items-center justify-center font-black text-white text-sm">
                  UC
                </div>
                <div className="leading-none">
                  <div className="font-black text-base tracking-wider">
                    UNIQUE
                  </div>
                  <div className="text-xs tracking-[0.2em] text-white/50">
                    CONSULTANCY
                  </div>
                </div>
              </div>
              <p className="text-white/50 text-sm leading-relaxed">
                Empowering businesses to reach their fullest potential through
                strategic insight.
              </p>
            </div>

            {/* Link columns */}
            {FOOTER_LINKS.map((col) => (
              <div key={col.heading}>
                <h4 className="font-bold text-sm tracking-wider uppercase mb-4 text-white/80">
                  {col.heading}
                </h4>
                <ul className="flex flex-col gap-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <button
                        type="button"
                        className="text-white/50 text-sm hover:text-white transition-colors"
                      >
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} Unique Consultancy. All rights
              reserved.
            </p>
            <p className="text-white/30 text-xs">
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white/60 transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
