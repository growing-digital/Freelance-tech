

import React, { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Code2,
  Smartphone,
  Megaphone,
  Layers3,
  MoveUpRight,
  Check,
  MessageCircle,
  Receipt,
  Palette,
  ShoppingBag,
  Instagram,
  Facebook,
  Linkedin,
  MapPin
} from "lucide-react";

const WHATSAPP_NUMBER = "919994735573";

const services = [
  {
    number: "01",
    title: "Website development",
    copy: "Digital experiences with a clear purpose. We build fast, responsive websites that make your business easier to discover, understand and choose.",
    tags: ["Business websites", "E-commerce", "Web applications"],
    icon: Code2
  },
  {
    number: "02",
    title: "Mobile app development",
    copy: "Useful, intuitive apps designed around the people who use them — from the first screen to the smallest interaction.",
    tags: ["Android & iOS", "UI / UX design", "App maintenance"],
    icon: Smartphone
  },
  {
    number: "03",
    title: "Digital marketing",
    copy: "A considered approach to visibility and growth, connecting your brand with the right audience through meaningful digital campaigns.",
    tags: ["SEO", "Social media", "Online advertising"],
    icon: Megaphone
  },
  {
    number: "04",
    title: "SaaS development",
    copy: "Practical cloud software that helps teams work smarter, serve customers better and scale without adding unnecessary complexity.",
    tags: ["Custom platforms", "Business automation", "Cloud solutions"],
    icon: Layers3
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollY } = useScroll();
  const heroParallax = useTransform(scrollY, [0, 700], [0, 72]);

  const closeMenu = () => setMenuOpen(false);

  // Contact form -> WhatsApp
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const name = formData.get("name")?.toString().trim() || "";
    const email = formData.get("email")?.toString().trim() || "";
    const phone = formData.get("phone")?.toString().trim() || "";
    const service = formData.get("service")?.toString() || "";
    const budget = formData.get("budget")?.toString() || "Not specified";
    const timeline = formData.get("timeline")?.toString() || "Not specified";
    const message = formData.get("message")?.toString().trim() || "No additional details";

    const whatsappMessage = `
Hello Freelance Tech!

I would like to discuss a new project.

CONTACT DETAILS
-------------------------
Name: ${name}
Email: ${email}
Phone: ${phone || "Not provided"}

PROJECT DETAILS
-------------------------
Service: ${service}
Estimated Budget: ${budget}
Expected Timeline: ${timeline}

Project Description:
${message}

I look forward to hearing from you.
    `;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <main>
      {/* HEADER */}
      <header className="site-header">
        <a
          className="brand"
          href="#home"
          aria-label="Freelance Tech home"
          onClick={closeMenu}
        >
          <img src="/freelance-tech-logo.webp" alt="Freelance Tech logo" />

          <span>
            freelance
            <span className="brand-accent">tech</span>
            <small>IDEAS INTO DIGITAL REALITY</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#products" onClick={closeMenu}>Products</a>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#about" onClick={closeMenu}>About</a>

          <a
            className="nav-cta"
            href="#contact"
            onClick={closeMenu}
          >
            Start a project <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div
            className="eyebrow"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <span className="eyebrow-dot" />
            INDEPENDENT DIGITAL PARTNER · MADURAI, INDIA
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            Good ideas deserve <em>great</em> digital experiences.
          </motion.h1>

          <motion.p
            className="hero-intro"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            We design and build thoughtful digital solutions that help
            ambitious businesses move forward — from their first website
            to their next big platform.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <a className="button button-primary" href="#contact">
              Tell us what you're building
              <ArrowUpRight size={17} />
            </a>

            <a className="text-link" href="#services">
              Explore our services
              <ArrowRight size={16} />
            </a>
          </motion.div>

          <div className="hero-note">
            <span className="note-line" />
            Built with care. Made for people. Designed for growth.
          </div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 34, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.85,
            delay: 0.18,
            ease: [0.22, 1, 0.36, 1]
          }}
          style={{ y: heroParallax }}
        >
          <div className="hero-visual-glow" />

          <img
            className="hero-services-image"
            src="/hero-services.webp"
            alt="SEO, social media marketing, website development and Google Ads"
          />

          <div className="hero-visual-caption">
            <span />
            STRATEGY · CREATIVE · PERFORMANCE
          </div>
        </motion.div>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line" />
          <span>01 / 04</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="intro-strip">
        <div className="section-wrap intro-inner">
          <p>
            Technology should make things <span>possible.</span>
            <br />
            Great execution makes them <span>matter.</span>
          </p>

          <div className="intro-side">
            A focused technology partner for businesses ready to make
            their next move.
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services section-wrap" id="services">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              WHAT WE DO
            </div>

            <h2>
              Services built around
              <br />
              <em>your next step.</em>
            </h2>
          </div>

          <p>
            From a strong online presence to software that powers your
            operations, we bring strategy, design and development together.
          </p>
        </div>

        <div className="service-list">
          <div className="service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  className={`service-card service-card-${index + 1}`}
                  key={service.number}
                  initial={{ opacity: 0, y: 45 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.12,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  <div className="service-card-top">
                    <span className="service-card-number">
                      {service.number} / 04
                    </span>

                    <motion.span
                      className="service-card-arrow"
                      whileHover={{ rotate: 45, scale: 1.15 }}
                    >
                      <ArrowUpRight size={22} />
                    </motion.span>
                  </div>

                  <div className="service-card-content">
                    <div className="service-card-text">
                      <h3>{service.title}</h3>
                      <p>{service.copy}</p>
                    </div>

                    <div className="service-card-art">
                      <div className="service-icon-orbit" />

                      <motion.div
                        className="service-card-icon"
                        animate={{
                          y: [0, -9, 0],
                          rotate: [-4, 4, -4]
                        }}
                        transition={{
                          duration: 4 + index * 0.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <Icon size={66} strokeWidth={1.35} />
                      </motion.div>
                    </div>
                  </div>

                  <div className="service-card-footer">
                    <div className="service-card-tags">
                      {service.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <a
                      href="#contact"
                      aria-label={`Enquire about ${service.title}`}
                    >
                      Explore <ArrowUpRight size={15} />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR PRODUCTS */}
      <section className="products-section" id="products">
        <div className="section-wrap">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                BUILT BY VEXATECH
              </div>
              <h2>
                Products made to
                <br />
                <em>make a difference.</em>
              </h2>
            </div>
            <p>
              Explore our own digital products, created to bring useful
              technology and thoughtful experiences to everyday needs.
            </p>
          </div>

          <div className="products-grid">
            <motion.a
              className="product-card product-card-invoice"
              href="https://vexainvoice.vexatech.in"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -9 }}
            >
              <div className="product-card-top">
                <span>01 / PRODUCT</span>
                <span className="product-open"><ArrowUpRight size={20} /></span>
              </div>
              <div className="product-symbol"><Receipt size={38} strokeWidth={1.5} /></div>
              <div className="product-card-copy">
                <span className="product-kicker">VEXATECH PRODUCT</span>
                <h3>Vexa Invoice</h3>
                <p>A dedicated digital product from our team. Visit the platform to explore its features.</p>
              </div>
              <div className="product-card-link">Explore product <ArrowUpRight size={16} /></div>
            </motion.a>

            <motion.a
              className="product-card product-card-varnam"
              href="https://varnam.vexatech.in"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              whileHover={{ y: -9 }}
            >
              <div className="product-card-top">
                <span>02 / PRODUCT</span>
                <span className="product-open"><ArrowUpRight size={20} /></span>
              </div>
              <div className="product-symbol"><Palette size={38} strokeWidth={1.5} /></div>
              <div className="product-card-copy">
                <span className="product-kicker">VEXATECH PRODUCT</span>
                <h3>Varnam</h3>
                <p>Discover another product from our portfolio, built with care by the VexaTech team.</p>
              </div>
              <div className="product-card-link">Explore product <ArrowUpRight size={16} /></div>
            </motion.a>

            <motion.a
              className="product-card product-card-grab"
              href="https://grab2go.in"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              whileHover={{ y: -9 }}
            >
              <div className="product-card-top">
                <span>03 / PRODUCT</span>
                <span className="product-open"><ArrowUpRight size={20} /></span>
              </div>
              <div className="product-symbol"><ShoppingBag size={38} strokeWidth={1.5} /></div>
              <div className="product-card-copy">
                <span className="product-kicker">VEXATECH PRODUCT</span>
                <h3>Grab2Go</h3>
                <p>Explore Grab2Go, one of the digital products developed as part of our growing portfolio.</p>
              </div>
              <div className="product-card-link">Explore product <ArrowUpRight size={16} /></div>
            </motion.a>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="approach" id="approach">
        <div className="section-wrap approach-inner">
          <div className="approach-copy">
            <div className="eyebrow eyebrow-light">
              <span className="eyebrow-dot" />
              HOW WE WORK
            </div>

            <h2>
              Clear thinking.
              <br />
              <em>Careful making.</em>
            </h2>

            <p>
              Good work starts with listening. We take time to understand
              your goals, make the complex feel simple, and keep you
              involved at every stage.
            </p>

            <a className="button button-light" href="#contact">
              Let's work together
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="process">
            {[
              [
                "01",
                "Discover",
                "Understand your business, audience and the real problem to solve."
              ],
              [
                "02",
                "Plan & design",
                "Shape the right direction, user journey and visual language."
              ],
              [
                "03",
                "Build",
                "Develop, test and refine with quality at every step."
              ],
              [
                "04",
                "Launch & grow",
                "Go live with confidence and keep improving over time."
              ]
            ].map(([n, title, desc]) => (
              <div className="process-item" key={n}>
                <span>{n}</span>

                <div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>

                <Check size={17} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      {/* <section className="about section-wrap" id="about">
        <div className="about-mark">
          <img src="/about-image.jpg" alt="Freelance Tech" />
        </div>

        <div className="about-content">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            A LITTLE ABOUT US
          </div>

          <h2>
            Small enough to care.
            <br />
            <em>Serious about the details.</em>
          </h2>

          <p>
            Freelance Tech is an independent technology company based in
            Madurai, Tamil Nadu. We bring together creative thinking and
            practical engineering to help businesses build a stronger
            digital future.
          </p>

          <div className="about-points">
            <span><Check size={15} /> Direct collaboration</span>
            <span><Check size={15} /> Solutions shaped around you</span>
            <span><Check size={15} /> Quality beyond launch day</span>
          </div>
        </div>
      </section> */}
      
      <section className="about section-wrap" id="about">

  <div className="about-content">
    <div className="eyebrow">
      <span className="eyebrow-dot" />
      A LITTLE ABOUT US
    </div>

    <h2>
      Small enough to care.
      <br />
      <em>Serious about the details.</em>
    </h2>

    <p>
      Freelance Tech is an independent technology company based in
      Madurai, Tamil Nadu. We bring together creative thinking and
      practical engineering to help businesses build a stronger
      digital future.
    </p>

    <div className="about-points">
      <span><Check size={15} /> Direct collaboration</span>
      <span><Check size={15} /> Solutions shaped around you</span>
      <span><Check size={15} /> Quality beyond launch day</span>
    </div>
  </div>

  <div className="about-visual">

    <div className="about-green-ring" />
    <div className="about-orange-circle" />

    <div className="about-main-image">
      <img src="/about-image.jpg" alt="Freelance Tech team" />
    </div>

    <div className="about-floating-card about-card-top">
      <div className="about-card-avatar">FT</div>
      <div>
        <strong>Freelance Tech</strong>
        <small>Digital Innovation</small>
      </div>
    </div>

    <div className="about-floating-card about-card-bottom">
      <div className="about-card-check">
        <Check size={18} />
      </div>
      <div>
        <strong>Ideas into reality</strong>
        <small>Creative technology solutions</small>
      </div>
    </div>

    <div className="about-decoration about-decoration-one" />
    <div className="about-decoration about-decoration-two" />

  </div>

</section>


      {/* CONTACT */}
      {/* <section className="contact section-wrap" id="contact">
        <motion.div
          className="contact-copy"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            HAVE A PROJECT IN MIND?
          </div>

          <h2>
            Let's make
            <br />
            <em>something matter.</em>
          </h2>

          <p>
            Every great project starts with a conversation.
            Tell us what you have in mind, and let's explore
            how we can bring your idea to life.
          </p>

          <div className="contact-location">
            <span className="location-mark" />
            Madurai, Tamil Nadu, India
          </div>

          <div className="contact-details">
            <a
              className="contact-detail"
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={19} />

              <span>
                <small>LET'S TALK ON WHATSAPP</small>
                +91 99947 35573
              </span>

              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="contact-note">
            <span className="note-line" />
            Tell us your idea. We'll help you plan the next step.
          </div>
        </motion.div>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="contact-form-heading">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              PROJECT ENQUIRY
            </div>

            <h3>Tell us about your project.</h3>

            <p>
              Share a few details so we can understand your requirements
              and get back to you with the right direction.
            </p>
          </div>

          <div className="contact-form-fields">
            <label>
              Your name <span>*</span>
              <input
                required
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
              />
            </label>

            <label>
              Email address <span>*</span>
              <input
                required
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
              />
            </label>

            <label>
              Phone number
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="Your contact number"
              />
            </label>

            <label>
              Service required <span>*</span>
              <select name="service" defaultValue="" required>
                <option value="" disabled>
                  Choose a service
                </option>
                <option>Website development</option>
                <option>Mobile app development</option>
                <option>Digital marketing</option>
                <option>SaaS development</option>
                <option>SEO optimization</option>
                <option>Branding and graphic design</option>
                <option>Other requirements</option>
              </select>
            </label>

            <label>
              Estimated project budget
              <select name="budget" defaultValue="">
                <option value="" disabled>
                  Select your budget
                </option>
                <option>Below ₹10,000</option>
                <option>₹10,000 – ₹25,000</option>
                <option>₹25,000 – ₹50,000</option>
                <option>₹50,000 – ₹1,00,000</option>
                <option>Above ₹1,00,000</option>
                <option>Need consultation</option>
              </select>
            </label>

            <label>
              Expected timeline
              <select name="timeline" defaultValue="">
                <option value="" disabled>
                  When would you like to start?
                </option>
                <option>Immediately</option>
                <option>Within 2 weeks</option>
                <option>Within a month</option>
                <option>Within 2–3 months</option>
                <option>Just exploring</option>
              </select>
            </label>

            <label className="contact-message-field">
              Tell us about your project
              <textarea
                name="message"
                rows="4"
                placeholder="Describe your idea, goals or requirements..."
              />
            </label>
          </div>

          <button
            className="button button-primary submit-button"
            type="submit"
          >
            Send project enquiry
            <MessageCircle size={17} />
          </button>

          <p className="form-note">
            <MessageCircle size={14} />
            Your enquiry will open in WhatsApp. Review the details
            and press Send to contact our team.
          </p>

          <p className="form-privacy">
            Your information is used only to respond to your enquiry.
          </p>
        </motion.form>
      </section> */}


      {/* CONTACT */}
      <section className="contact contact-premium section-wrap" id="contact">
        <div className="contact-premium-glow" />

        <motion.div
          className="contact-premium-copy"
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            LET'S CREATE SOMETHING GREAT
          </div>

          <h2>
            Have an idea?
            <br />
            <em>Let's bring it to life.</em>
          </h2>

          <p className="contact-premium-intro">
            Whether you're starting a new business, upgrading your digital
            presence or building something ambitious, we're ready to listen.
            Tell us what you're planning.
          </p>

          <div className="contact-premium-points">
            <div>
              <span className="contact-point-icon"><Check size={17} /></span>
              <span>
                <strong>Personal attention</strong>
                <small>Direct communication from start to finish</small>
              </span>
            </div>

            <div>
              <span className="contact-point-icon"><Check size={17} /></span>
              <span>
                <strong>Clear project planning</strong>
                <small>Practical solutions for your business goals</small>
              </span>
            </div>

            <div>
              <span className="contact-point-icon"><Check size={17} /></span>
              <span>
                <strong>Built for growth</strong>
                <small>Thoughtful work that lasts beyond launch</small>
              </span>
            </div>
          </div>

          <div className="contact-premium-direct">
            <span className="contact-direct-icon">
              <MessageCircle size={21} />
            </span>

            <span>
              <small>HAVE A QUICK QUESTION?</small>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat with our team <ArrowUpRight size={15} />
              </a>
            </span>
          </div>

          <div className="contact-premium-location">
            <span className="location-mark" />
            Madurai, Tamil Nadu, India
          </div>
        </motion.div>

        <motion.div
          className="contact-premium-card"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="contact-card-top">
            <div>
              <span className="contact-card-kicker">PROJECT ENQUIRY</span>
              <h3>Let's talk about your project.</h3>
              <p>Complete the form and we'll connect with you on WhatsApp.</p>
            </div>

            <div className="contact-card-number">01<span> / 01</span></div>
          </div>

          <form className="contact-premium-form" onSubmit={handleSubmit}>
            <div className="contact-premium-grid">
              <label>
                Your name <span>*</span>
                <input
                  required
                  name="name"
                  type="text"
                  autoComplete="name"
                />
              </label>

              <label>
                Email address <span>*</span>
                <input
                  required
                  name="email"
                  type="email"
                  autoComplete="email"
                />
              </label>

              <label>
                Phone number
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91"
                />
              </label>

              <label>
                Service required <span>*</span>
                <select name="service" defaultValue="" required>
                  <option value="" disabled>Select a service</option>
                  <option>Website development</option>
                  <option>Mobile app development</option>
                  <option>Digital marketing</option>
                  <option>SaaS development</option>
                  <option>SEO optimization</option>
                  <option>Branding and graphic design</option>
                  <option>Other requirements</option>
                </select>
              </label>

              <label>
                Estimated budget
                <select name="budget" defaultValue="">
                  <option value="" disabled>Select your budget</option>
                  <option>Below ₹10,000</option>
                  <option>₹10,000 – ₹25,000</option>
                  <option>₹25,000 – ₹50,000</option>
                  <option>₹50,000 – ₹1,00,000</option>
                  <option>Above ₹1,00,000</option>
                  <option>Need consultation</option>
                </select>
              </label>

              <label>
                Project timeline
                <select name="timeline" defaultValue="">
                  <option value="" disabled>Select a timeline</option>
                  <option>Immediately</option>
                  <option>Within 2 weeks</option>
                  <option>Within a month</option>
                  <option>Within 2–3 months</option>
                  <option>Just exploring</option>
                </select>
              </label>
            </div>

            <label className="contact-premium-message">
              Tell us about your idea
              <textarea
                name="message"
                rows="4"
                placeholder="What are you looking to achieve? Tell us a little about your project..."
              />
            </label>

            <button
              className="contact-premium-submit"
              type="submit"
            >
              <span>Send project enquiry</span>
              <span className="contact-submit-icon">
                <ArrowUpRight size={19} />
              </span>
            </button>

            <div className="contact-premium-footnote">
              <MessageCircle size={14} />
              Your details will open in WhatsApp. Review and press Send to contact us.
            </div>
          </form>
        </motion.div>
      </section>


      {/* FOOTER */}
    
<footer className="footer" id="footer">
  <div className="footer-main section-wrap">

    {/* BRAND */}
    <div className="footer-column footer-brand-column">
      <a className="brand footer-brand" href="#home">
        <img src="/freelance-tech-logo.webp" alt="Freelance Tech" />
        <span>
          freelance<span className="brand-accent">tech</span>
          <small>IDEAS INTO DIGITAL REALITY</small>
        </span>
      </a>

      <p className="footer-description">
        Thoughtful technology for what comes next.
        We turn creative ideas into meaningful digital experiences.
      </p>

      <div className="footer-socials">
        <a href="https://www.instagram.com/_freelancetech_?bqrl=MWh1amV1ODhmNGFwYg==/" target="_blank"
          rel="noopener noreferrer" aria-label="Instagram">
          <Instagram size={18} />
        </a>
        <a href="https://www.facebook.com/" target="_blank"
          rel="noopener noreferrer" aria-label="Facebook">
          <Facebook size={18} />
        </a>
        <a href="https://www.linkedin.com/" target="_blank"
          rel="noopener noreferrer" aria-label="LinkedIn">
          <Linkedin size={18} />
        </a>
      </div>
    </div>

    {/* QUICK LINKS */}
    <div className="footer-column">
      <h4>Explore</h4>
      <a href="#home">Home</a>
      <a href="#about">About Us</a>
      <a href="#services">Our Services</a>
      <a href="#products">Our Products</a>
      <a href="#contact">Contact</a>
    </div>

    {/* PRODUCTS */}
    <div className="footer-column">
      <h4>Our Products</h4>
      <a href="https://vexainvoice.vexatech.in"
        target="_blank" rel="noopener noreferrer">
        Vexa Invoice <ArrowUpRight size={13} />
      </a>
      <a href="https://varnam.vexatech.in"
        target="_blank" rel="noopener noreferrer">
        Varnam <ArrowUpRight size={13} />
      </a>
      <a href="https://grab2go.in"
        target="_blank" rel="noopener noreferrer">
        Grab2Go <ArrowUpRight size={13} />
      </a>
    </div>

    {/* CONTACT */}
    <div className="footer-column footer-contact">
      <h4>Let's Connect</h4>
      <p>Have an idea? Let's build something great together.</p>
      <a href="#contact" className="footer-contact-link">
        Start a conversation <MoveUpRight size={15} />
      </a>
    </div>

  </div>

  {/* BOTTOM BAR */}
  <div className="footer-bottom">
    <div className="section-wrap footer-bottom-inner">
      <span>
        © {new Date().getFullYear()} Freelance Tech. All rights reserved.
      </span>

      <span className="footer-location">
        <MapPin size={14} />
        Madurai · Tamil Nadu · India
      </span>

      <a href="#home" className="back-top">
        BACK TO TOP <MoveUpRight size={14} />
      </a>
    </div>
  </div>
</footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        className="whatsapp-float"
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          "Hello Freelance Tech! I would like to discuss a project."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Freelance Tech on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <MessageCircle size={25} />
      </a>
    </main>
  );
}

export default App;
