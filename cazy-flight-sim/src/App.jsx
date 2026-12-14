import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_LINK,
  features,
  privacySections,
  termsSections,
  faqs,
} from "./content.js";

const PAGES = ["marketing", "privacy", "term", "support"];
const TITLES = {
  marketing: "Cazy Flight Simulator",
  privacy: "Privacy Policy | Cazy Flight Simulator",
  term: "Terms of Service | Cazy Flight Simulator",
  support: "Support | Cazy Flight Simulator",
};
const NAV = [
  { id: "marketing", label: "Home" },
  { id: "privacy", label: "Privacy" },
  { id: "term", label: "Terms" },
  { id: "support", label: "Support" },
];

const EASE = [0.22, 1, 0.36, 1];

function getPageFromUrl() {
  const p = new URLSearchParams(window.location.search).get("page");
  return PAGES.includes(p) ? p : "marketing";
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem("cazy-theme");
    if (saved === "dark" || saved === "light") return saved;
  } catch (e) {}
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

const pageVariants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
};

const listVariants = {
  animate: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const itemVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

function Section({ title, children }) {
  return (
    <motion.section variants={itemVariants} className="legal-section">
      <h2>{title}</h2>
      {children}
    </motion.section>
  );
}

function Marketing() {
  return (
    <motion.div variants={listVariants} initial="initial" animate="animate">
      <motion.span className="hero-badge" variants={itemVariants}>
        Flight simulator for everyone
      </motion.span>
      <motion.h1 variants={itemVariants}>
        Take the controls.
        <br />
        <span className="gradient-text">Fly the skies.</span>
      </motion.h1>
      <motion.p className="lead" variants={itemVariants}>
        Cazy Flight Simulator lets you fly a range of aircraft from takeoff to landing. Explore the world from the cockpit or from multiple camera angles, and enjoy smooth, immersive flying.
      </motion.p>

      <motion.div className="store-buttons" variants={itemVariants}>
        <a className="btn" href="#" target="_blank" rel="noopener">Download on the App Store</a>
        <a className="btn secondary" href="#" target="_blank" rel="noopener">Get it on Google Play</a>
      </motion.div>

      <motion.h2 className="section-title" variants={itemVariants}>Features</motion.h2>
      <div className="features">
        {features.map((f) => (
          <motion.div
            key={f.title}
            className="feature"
            variants={itemVariants}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
          >
            <div className="ico">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function Legal({ title, intro, sections }) {
  return (
    <motion.div variants={listVariants} initial="initial" animate="animate" className="legal">
      <motion.h1 variants={itemVariants}>{title}</motion.h1>
      <motion.p className="lead" variants={itemVariants}>{intro}</motion.p>
      {sections.map((s) => (
        <Section key={s.title} title={s.title}>
          {s.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {s.bullets && (
            <ul>
              {s.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}
        </Section>
      ))}
    </motion.div>
  );
}

function Support() {
  const [open, setOpen] = useState(0);
  return (
    <motion.div variants={listVariants} initial="initial" animate="animate">
      <motion.h1 variants={itemVariants}>Support</motion.h1>
      <motion.p className="lead" variants={itemVariants}>
        Need help with Cazy Flight Simulator? We're here for you.
      </motion.p>

      <motion.div className="card contact-card" variants={itemVariants}>
        <div className="contact-row">
          <div className="contact-item">
            <div className="label">Email</div>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
          <div className="contact-item">
            <div className="label">Phone</div>
            <a href={`tel:${CONTACT_PHONE_LINK}`}>{CONTACT_PHONE_DISPLAY}</a>
          </div>
        </div>
        <p className="muted small">We usually respond within 2 to 3 business days.</p>
      </motion.div>

      <motion.h2 className="section-title" variants={itemVariants}>Frequently asked questions</motion.h2>
      <div className="faq">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <motion.div key={f.q} className="faq-item" variants={itemVariants}>
              <button
                className="faq-q"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span>{f.q}</span>
                <motion.span
                  className="chev"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.25 }}
                >
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="faq-a-wrap"
                  >
                    <p className="faq-a">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      <motion.h2 className="section-title" variants={itemVariants}>Report a bug</motion.h2>
      <motion.p variants={itemVariants}>
        When reporting an issue, please include your device model, OS version, app version, and a short description of what happened.
      </motion.p>
    </motion.div>
  );
}

export default function App() {
  const [page, setPage] = useState(getPageFromUrl);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const onPop = () => setPage(getPageFromUrl());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("cazy-theme", theme); } catch (e) {}
  }, [theme]);

  useEffect(() => {
    document.title = TITLES[page];
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const navigate = (p) => {
    const path = window.location.pathname;
    const url = p === "marketing" ? path : `${path}?page=${p}`;
    window.history.pushState({}, "", url);
    setPage(p);
  };

  return (
    <div className="app">
      <header className="site-header">
        <div className="header-inner">
          <a
            className="brand"
            href="?page=marketing"
            onClick={(e) => { e.preventDefault(); navigate("marketing"); }}
          >
            <span className="brand-icon">✈</span>
            Cazy Flight Simulator
          </a>

          <nav className="nav">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={n.id === "marketing" ? "?page=marketing" : `?page=${n.id}`}
                className={page === n.id ? "active" : ""}
                onClick={(e) => { e.preventDefault(); navigate(n.id); }}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <button
            className="theme-toggle"
            aria-label="Toggle dark and light mode"
            title="Toggle theme"
            onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                style={{ display: "inline-block" }}
              >
                {theme === "dark" ? "☀️" : "🌙"}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </header>

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {page === "marketing" && <Marketing />}
            {page === "privacy" && (
              <Legal
                title="Privacy Policy"
                intro='This Privacy Policy explains how Cazy Flight Simulator ("we", "us", or "our") handles information when you use our mobile application ("the App").'
                sections={privacySections}
              />
            )}
            {page === "term" && (
              <Legal
                title="Terms of Service"
                intro='These Terms of Service ("Terms") govern your use of Cazy Flight Simulator ("the App"). By downloading or using the App, you agree to these Terms.'
                sections={termsSections}
              />
            )}
            {page === "support" && <Support />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="site-footer">
        © {new Date().getFullYear()} Cazy Flight Simulator. All rights reserved.
      </footer>
    </div>
  );
}
