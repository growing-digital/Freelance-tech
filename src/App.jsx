
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Monitor,
  Smartphone,
  BarChart3,
  Cloud,
  FileText,
  Palette,
  ShoppingBag,
  BriefcaseBusiness,
  Check,
  MessageCircle,
  Instagram,
  Facebook,
  Linkedin,
  MapPin,
  Code2,
  Rocket,
  Target,
  Handshake,
  ShieldCheck,
  Mail,
  Phone,
  Globe,
  Send,
  Sparkles,
  Search,
} from "lucide-react";

const WHATSAPP_NUMBER = "919994735573";

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Modern, responsive websites designed to communicate your brand, engage visitors and turn opportunities into customers.",
    tags: ["Business Websites", "E-commerce", "Web Applications"],
    icon: Monitor,
  },
  {
    number: "02",
    title: "Mobile App Development",
    description:
      "Intuitive mobile experiences built to help your business connect with customers wherever they are.",
    tags: ["Android & iOS", "UI / UX Design", "App Maintenance"],
    icon: Smartphone,
  },
  {
    number: "03",
    title: "Digital Marketing",
    description:
      "Strategic digital campaigns that increase visibility, build meaningful engagement and generate business growth.",
    tags: ["SEO", "Social Media", "Paid Advertising"],
    icon: BarChart3,
  },
  {
    number: "04",
    title: "SaaS Development",
    description:
      "Scalable software solutions that simplify workflows, automate operations and help businesses work smarter.",
    tags: ["Custom Platforms", "Automation", "Cloud Solutions"],
    icon: Cloud,
  },
];


const products = [
  {
    number: "01",
    category: "BUSINESS MANAGEMENT",
    title: "Invoice",
    description:
      "A simple and professional invoicing solution designed to make business billing easier.",
    link: "https://vexainvoice.vexatech.in",
    icon: FileText,
  },
  {
    number: "02",
    category: "CREATIVE PLATFORM",
    title: "Varnam",
    description:
      "A creative digital experience built to bring ideas, colours and visual expression together.",
    link: "https://varnam.vexatech.in",
    icon: Palette,
  },
  {
    number: "03",
    category: "ONLINE SHOPPING",
    title: "Grab2Go",
    description:
      "A convenient online shopping experience designed around simple discovery and easy access.",
    link: "https://grab2go.in",
    icon: ShoppingBag,
  },
  {
    number: "04",
    category: "BUSINESS PRODUCTIVITY",
    title: "Workspace",
    description:
      "A smarter workspace experience designed to help teams organise tasks, manage work and stay productive.",
    link: "#contact",
    icon: BriefcaseBusiness,
  },
];


const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business, goals, audience and the challenges you want to solve.",
    icon: Search,
  },
  {
    number: "02",
    title: "Plan & Design",
    description:
      "We create a clear strategy and design an experience that fits your brand.",
    icon: Target,
  },
  {
    number: "03",
    title: "Build",
    description:
      "We turn the approved direction into a reliable, responsive digital solution.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Launch & Grow",
    description:
      "We launch your project and help you move forward with continued improvements.",
    icon: Rocket,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Products", href: "#products" },
    { label: "Our approach", href: "#approach" },
    { label: "About", href: "#about" },
  ];

  return (
    <header className="site-header">
      <a href="#home" className="brand" onClick={closeMenu}>
        <img src="/freelance-tech-logo.webp" alt="Freelance Tech logo" />
        <span>
          Freelance<span className="brand-accent">Tech</span>
          <small>DIGITAL EXPERIENCES</small>
        </span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      <nav className={`nav ${menuOpen ? "nav-open" : ""}`}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}

        <a
          href="#contact"
          className="nav-cta"
          onClick={closeMenu}
        >
          Start a project <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <motion.div
        className="hero-copy"
        initial="hidden"
        animate="visible"
        variants={stagger}
      >
        <motion.div className="eyebrow" variants={fadeUp}>
          <span className="eyebrow-dot" />
          INDEPENDENT DIGITAL PARTNER · MADURAI, INDIA
        </motion.div>

        <motion.h1 variants={fadeUp}>
          Good ideas deserve{" "}
          <em>great digital experiences.</em>
        </motion.h1>

        <motion.p className="hero-intro" variants={fadeUp}>
          We help businesses turn ideas into meaningful digital
          experiences through thoughtful design, modern technology
          and creative digital strategies.
        </motion.p>

        <motion.div className="hero-actions" variants={fadeUp}>
          <a href="#contact" className="button button-primary">
            Let's work together <ArrowUpRight size={17} />
          </a>

          <a href="#services" className="text-link">
            Explore our services <ArrowRight size={16} />
          </a>
        </motion.div>

        <motion.div className="hero-note" variants={fadeUp}>
          <span className="note-line" />
          DESIGN · DEVELOPMENT · DIGITAL GROWTH
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.94, y: 25 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.25 }}
      >
        <div className="hero-visual-glow" />

        <motion.img
          className="hero-services-image"
          src="/hero-services.webp"
          alt="Digital services and creative technology"
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="hero-visual-caption">
          <span />
          IDEAS INTO DIGITAL REALITY
        </div>
      </motion.div>

      <div className="hero-bottom">
        <span className="scroll-line" />
        SCROLL TO EXPLORE
      </div>
    </section>
  );
}

function IntroStrip() {
  return (
    <section className="intro-strip">
      <div className="section-wrap intro-inner">
        <p>
          Technology with purpose.
          <br />
          Creativity with <span>direction.</span>
        </p>

        <div className="intro-side">
          From the first idea to the final launch, we create digital
          solutions that help businesses move forward with confidence.
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services section-wrap" id="services">
      <motion.div
        className="section-heading"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
      >
        <div>
          <motion.div className="eyebrow" variants={fadeUp}>
            <span className="eyebrow-dot" />
            WHAT WE DO
          </motion.div>

          <motion.h2 variants={fadeUp}>
            Digital solutions.
            <br />
            <em>Real possibilities.</em>
          </motion.h2>
        </div>

        <motion.p variants={fadeUp}>
          We combine technology, creativity and strategy to build
          solutions that support your business at every stage.
        </motion.p>
      </motion.div>

      <motion.div
        className="service-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        variants={stagger}
      >
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <motion.article
              className="service-card"
              key={service.number}
              variants={fadeUp}
            >
              <div className="service-card-top">
                <span className="service-card-number">
                  SERVICE / {service.number}
                </span>

                <span className="service-card-arrow">
                  <ArrowUpRight size={19} />
                </span>
              </div>

              <div className="service-card-content">
                <div className="service-card-text">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>

                <div className="service-card-art">
                  <span className="service-icon-orbit" />
                  <span className="service-card-icon">
                    <Icon size={58} strokeWidth={1.25} />
                  </span>
                </div>
              </div>

              <div className="service-card-footer">
                <div className="service-card-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <a href="#contact">
                  Discuss <ArrowUpRight size={13} />
                </a>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}

function Products() {
  return (
    <section className="products-section" id="products">
      <div className="section-wrap">
        <motion.div
          className="section-heading"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <div>
            {/* <motion.div className="eyebrow" variants={fadeUp}>
              <span className="eyebrow-dot" />
              BUILT BY VEXATECH
            </motion.div> */}

            <motion.h2 variants={fadeUp}>
              Ideas we've
              <br />
              <em>turned into products.</em>
            </motion.h2>
          </div>

          <motion.p variants={fadeUp}>
            Explore digital products built to solve everyday
            challenges and create useful experiences.
          </motion.p>
        </motion.div>

        <motion.div
          className="products-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
        >
          {products.map((product) => {
            const Icon = product.icon;

            return (
              <motion.a
                className="product-card"
                href={product.link}
                target="_blank"
                rel="noopener noreferrer"
                key={product.number}
                variants={fadeUp}
              >
                <div className="product-card-top">
                  <span>PRODUCT / {product.number}</span>

                  <span className="product-open">
                    <ArrowUpRight size={19} />
                  </span>
                </div>

                <div className="product-symbol">
                  <Icon size={37} strokeWidth={1.5} />
                </div>

                <div className="product-card-copy">
                  <span className="product-kicker">
                    {product.category}
                  </span>

                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                </div>

                <div className="product-card-link">
                  Explore product <ArrowUpRight size={15} />
                </div>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="approach" id="approach">
      <div className="section-wrap approach-inner">
        <motion.div
          className="approach-copy"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.div
            className="eyebrow eyebrow-light"
            variants={fadeUp}
          >
            <span className="eyebrow-dot" />
            HOW WE WORK
          </motion.div>

          <motion.h2 variants={fadeUp}>
            A thoughtful process.
            <br />
            <em>Better outcomes.</em>
          </motion.h2>

          <motion.p variants={fadeUp}>
            Great digital work starts with understanding. Our process
            brings clarity to every stage, from the first conversation
            to the final launch.
          </motion.p>

          <motion.a
            href="#contact"
            className="button button-light"
            variants={fadeUp}
          >
            Start a conversation <ArrowUpRight size={16} />
          </motion.a>
        </motion.div>

        <motion.div
          className="process"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          {processSteps.map((step) => {
            const Icon = step.icon;

            return (
              <motion.div
                className="process-item"
                key={step.number}
                variants={fadeUp}
              >
                <span>{step.number}</span>

                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>

                <Icon size={20} strokeWidth={1.5} />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const points = [
    "Solutions built around your business goals",
    "Modern technology and thoughtful design",
    "A collaborative approach from start to finish",
    "Focused on long-term digital growth",
  ];

  return (
    <section className="about section-wrap" id="about">
      <motion.div
        className="about-content"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
      >
        <motion.div className="eyebrow" variants={fadeUp}>
          <span className="eyebrow-dot" />
          A LITTLE ABOUT US
        </motion.div>

        <motion.h2 variants={fadeUp}>
          Independent thinking.
          <br />
          <em>Digital ambition.</em>
        </motion.h2>

        <motion.p variants={fadeUp}>
          Freelance Tech is an independent technology partner based
          in Madurai, Tamil Nadu. We bring together design,
          development and digital strategy to help businesses build
          a stronger presence in an evolving digital world.
        </motion.p>

        <motion.p variants={fadeUp}>
          Whether you're starting with an idea or improving an
          existing business, we focus on creating practical,
          meaningful and reliable digital experiences.
        </motion.p>

        <motion.div className="about-points" variants={stagger}>
          {points.map((point) => (
            <motion.span key={point} variants={fadeUp}>
              <Check size={16} />
              {point}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="about-visual"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="about-green-ring" />
        <div className="about-orange-circle" />

        <div className="about-main-image">
          <img src="/about-image.jpg" alt="Freelance Tech workspace" />
        </div>

        <div className="about-floating-card about-card-top">
          <span className="about-card-avatar">
            <Sparkles size={17} />
          </span>

          <div>
            <strong>Creative thinking</strong>
            <small>Ideas into experiences</small>
          </div>
        </div>

        <div className="about-floating-card about-card-bottom">
          <span className="about-card-check">
            <ShieldCheck size={18} />
          </span>

          <div>
            <strong>Built with purpose</strong>
            <small>Technology that matters</small>
          </div>
        </div>

        <span className="about-decoration about-decoration-one" />
        <span className="about-decoration about-decoration-two" />
      </motion.div>
    </section>
  );
}

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = `
Hello Freelance Tech!

I would like to discuss a project.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Project Details:
${formData.message}
    `.trim();

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="contact-reference section-wrap" id="contact">
      <div className="contact-orange-shape contact-orange-top" />
      <div className="contact-orange-shape contact-orange-bottom" />
      <div className="contact-orange-dot" />

      <motion.div
        className="contact-reference-form-wrap"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
      >
        <motion.span
          className="contact-reference-eyebrow"
          variants={fadeUp}
        >
          LET'S CREATE SOMETHING
        </motion.span>

        <motion.h2 variants={fadeUp}>
          Have a project
          <br />
          in mind?
        </motion.h2>

        <motion.p
          className="contact-reference-description"
          variants={fadeUp}
        >
          Tell us a little about your idea. Let's discuss how we can
          turn it into something meaningful.
        </motion.p>

        <motion.form
          className="contact-reference-form"
          onSubmit={handleSubmit}
          variants={fadeUp}
        >
          <label>
            <span>Your name *</span>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            <span>Email address *</span>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            <span>Phone number</span>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
            />
          </label>

          <label>
            <span>Tell us about your project *</span>
            <textarea
              name="message"
              placeholder="What would you like to build?"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </label>

          <button
            type="submit"
            className="contact-reference-submit"
          >
            Send enquiry through WhatsApp
            <ArrowUpRight size={17} />
          </button>

          <p className="contact-reference-note">
            Your enquiry will open directly in WhatsApp so we can
            continue the conversation.
          </p>
        </motion.form>
      </motion.div>

      <motion.div
        className="contact-reference-info"
        initial={{ opacity: 0, x: 35 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8 }}
      >
        <div className="contact-info-decoration" />

        <span className="contact-info-kicker">
          GET IN TOUCH
        </span>

        <h3>
          Let's talk
          <br />
          about your idea.
        </h3>

        <div className="contact-info-list">
          <a
            className="contact-info-item"
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-info-icon">
              <MessageCircle size={18} />
            </span>

            <span>
              <small>WHATSAPP</small>
              +91 99947 35573
            </span>

            <ArrowUpRight className="contact-info-arrow" size={17} />
          </a>

          <a
            className="contact-info-item"
            href="mailto:hello@freelancetech.in"
          >
            <span className="contact-info-icon">
              <Mail size={18} />
            </span>

            <span>
              <small>EMAIL</small>
              hello@freelancetech.in
            </span>

            <ArrowUpRight className="contact-info-arrow" size={17} />
          </a>

          <div className="contact-info-item">
            <span className="contact-info-icon">
              <MapPin size={18} />
            </span>

            <span>
              <small>LOCATION</small>
              Madurai, Tamil Nadu, India
            </span>
          </div>
        </div>

        <div className="contact-info-footer">
          <span className="contact-info-dot" />
          Available for new projects
        </div>
      </motion.div>
    </section>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="section-wrap footer-main">
        <div className="footer-brand-column">
          <a href="#home" className="brand">
            <img
              src="/freelance-tech-logo.webp"
              alt="Freelance Tech logo"
            />

            <span>
              Freelance<span className="brand-accent">Tech</span>
              <small>DIGITAL EXPERIENCES</small>
            </span>
          </a>

          <p className="footer-description">
            Creating meaningful digital experiences through
            technology, design and strategy.
          </p>

          <div className="footer-socials">
            <a
              href="https://www.instagram.com/_freelancetech_/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={17} />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <Facebook size={17} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={17} />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#products">Products</a>
          <a href="#about">About us</a>
        </div>

        <div className="footer-column">
          <h4>Our Services</h4>
          <a href="#services">Website Development</a>
          <a href="#services">Mobile App Development</a>
          <a href="#services">Digital Marketing</a>
          <a href="#services">SaaS Development</a>
        </div>

        <div className="footer-column">
          <h4>Get in touch</h4>

          <p>
            Have an idea or project?
            <br />
            Let's make it happen.
          </p>

          <a href={`https://wa.me/${WHATSAPP_NUMBER}`}>
            <Phone size={13} />
            +91 99947 35573
          </a>

          <a href="mailto:hello@freelancetech.in">
            <Mail size={13} />
            hello@freelancetech.in
          </a>

          <a href="#contact" className="footer-contact-link">
            Start a project <ArrowUpRight size={13} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="section-wrap footer-bottom-inner">
          <span>
            © {currentYear} Freelance Tech. All rights reserved.
          </span>

          <span className="footer-location">
            <MapPin size={13} />
            Madurai, India
          </span>

          <a href="#home" className="back-top">
            BACK TO TOP <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle size={26} />
    </a>
  );
}

export default function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <IntroStrip />
        <Services />
        <Products />
        <Approach />
        <About />
        <Contact />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
