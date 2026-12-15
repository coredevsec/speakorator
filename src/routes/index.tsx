import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Mic,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

import { SiteNavbar } from "../components/site-navbar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { supabase } from "../lib/supabase";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Orator by Corenator | Public Speaking and Telemarketing Practice",
      },
      {
        name: "description",
        content:
          "Orator by Corenator offers voice-following public-speaking and telemarketing practice, call scripts, simulated caller objections, and delivery feedback.",
      },
      { property: "og:title", content: "Orator by Corenator | Speaking and Telemarketing Practice" },
      { property: "og:site_name", content: "Orator by Corenator" },
      {
        property: "og:description",
        content:
          "Practice speeches and sales calls with a voice-following teleprompter, ready-made telemarketing scripts, simulated caller objections, and feedback.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://orator.corenator.com/" },
      { property: "og:image", content: "https://orator.corenator.com/apple-touch-icon.png" },
      { property: "og:image:alt", content: "Orator by Corenator logo" },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "180" },
      { property: "og:image:height", content: "180" },
      { name: "twitter:image", content: "https://orator.corenator.com/apple-touch-icon.png" },
      { name: "twitter:image:alt", content: "Orator by Corenator logo" },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: "https://orator.corenator.com/" }],
  }),
  component: LandingPage,
});

const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.corenator.com/#organization",
      name: "Corenator",
      url: "https://www.corenator.com/",
      logo: "https://orator.corenator.com/orator-mark.svg",
      email: "support@corenator.com",
      description:
        "A company building technology, entertainment, and stories that connect people, brands, and culture.",
    },
    {
      "@type": "WebSite",
      "@id": "https://orator.corenator.com/#website",
      name: "Orator by Corenator",
      alternateName: ["Orator", "Orator by Corenator"],
      url: "https://orator.corenator.com/",
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.corenator.com/orator#software",
      name: "Orator by Corenator",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Public-speaking and telemarketing practice app with a voice-following teleprompter, ready-made call scripts, simulated caller objections, and delivery feedback.",
      url: "https://www.corenator.com/orator",
      sameAs: ["https://orator.corenator.com/"],
      creator: { "@id": "https://www.corenator.com/#organization" },
      publisher: { "@id": "https://www.corenator.com/#organization" },
      offers: {
        "@type": "Offer",
        priceCurrency: "USD",
        price: "0",
        availability: "https://schema.org/InStock",
      },
    },
  ],
};

function LandingPage() {
  const navigate = useNavigate();
  const previewWords =
    "Good communication grows through practice, patience, and a steady voice. Each rehearsal builds clarity, confidence, and connection.".split(" ");
  const [activePreviewWord, setActivePreviewWord] = useState(0);
  const communityQuotes = [
    {
      quote: "I can see exactly where I am instead of losing my place.",
      source: "Public speaking learner",
    },
    {
      quote: "The word-by-word guide makes rehearsing feel much less overwhelming.",
      source: "Practice feedback",
    },
    {
      quote: "It gives my practice a clear rhythm and a useful next step.",
      source: "Practice feedback",
    },
    {
      quote: "I rehearse presentations with less stress and a much steadier pace.",
      source: "Orator user",
    },
    {
      quote: "Seeing my filler words and pauses makes it easier to know what to improve.",
      source: "Orator user",
    },
    {
      quote: "It is simple to paste a script, read aloud, and keep my place.",
      source: "Orator user",
    },
    {
      quote: "Rehearse a call opener, pause for a customer objection, then continue your script without losing your place.",
      source: "Telemarketing mode preview",
    },
  ];
  const [activeCommunityQuote, setActiveCommunityQuote] = useState(0);
  const [activePricingPeriod, setActivePricingPeriod] = useState<"weekly" | "monthly" | "yearly">("monthly");
  const pricingPlans = {
    weekly: {
      name: "Weekly",
      price: "$2.99",
      cadence: "per week",
      billed: "Billed weekly",
      description: "Starter plan for quick practice.",
    },
    monthly: {
      name: "Monthly",
      price: "$5.99",
      cadence: "per month",
      billed: "Billed monthly",
      description: "Most flexible for regular speakers.",
    },
    yearly: {
      name: "Yearly",
      price: "$71.88",
      cadence: "per year",
      billed: "Billed yearly",
      description: "Unlimited access for power users.",
    },
  } as const;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      setActivePreviewWord((active) => (active + 1) % previewWords.length);
    }, 520);
    return () => window.clearInterval(interval);
  }, [previewWords.length]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      setActiveCommunityQuote((active) => (active + 1) % communityQuotes.length);
    }, 4000);
    return () => window.clearInterval(interval);
  }, [communityQuotes.length]);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const targets = document.querySelectorAll<HTMLElement>(
      ".landing-page > :not(.site-navbar):not(.landing-hero)",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    targets.forEach((target) => {
      target.classList.add("landing-scroll-reveal");
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!supabase) return;
    let active = true;

    void supabase.auth.getSession().then(({ data }) => {
      if (!active || !data.session) return;
      void navigate({ to: "/practice", search: { tab: "speaking" }, replace: true });
    });

    return () => {
      active = false;
    };
  }, [navigate]);

  return (
    <main className="landing-page landing-home-page">
      <div className="landing-background-carousel" aria-hidden="true">
        <div className="landing-background-track">
          <img src="/landing-background/public-speaker.jpg" alt="" />
          <img src="/landing-background/content-creator.jpg" alt="" />
          <img src="/landing-background/public-speaker.jpg" alt="" />
          <img src="/landing-background/content-creator.jpg" alt="" />
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
      />
      <SiteNavbar brandText="Orator" brandTo="/" showMenu={false} landingMenu>
        <nav className="landing-nav" aria-label="Account actions">
          <Link to="/sign-up" className="landing-nav-cta orator-get-started orator-action-cta">
            Get Started
          </Link>
        </nav>
      </SiteNavbar>

      <section className="landing-hero">
        <div className="landing-hero-background-carousel" aria-hidden="true">
          <div className="landing-hero-background-track">
            <img src="/landing-background/public-speaker.jpg" alt="" />
            <img src="/landing-background/content-creator.jpg" alt="" />
            <img src="/landing-background/public-speaker.jpg" alt="" />
            <img src="/landing-background/content-creator.jpg" alt="" />
          </div>
        </div>
        <div className="landing-hero-copy">
          <span className="practice-kicker">SPEAKING CONFIDENCE</span>
          <h1 className="hero-headline-animate">Speak more clearly. Feel more ready.</h1>
          <p className="hero-subtext-animate">
            Orator is an AI public speaking app and voice-following teleprompter. Practice your
            speech and get real-time feedback on pace, clarity, filler words, and pauses.
          </p>
          <p className="hero-subtext-animate hero-subtext-secondary">
            Paste a script or choose a passage, then practice speaking with clear, helpful coaching.
            Start free and build confidence one session at a time.
          </p>
        </div>
      </section>

      <section className="orator-trust-marquee" aria-label="Orator speaker community">
        <p className="practice-kicker orator-trust-label">TRUSTED BY 6,837 SPEAKERS</p>
        <div className="orator-marquee-mask">
          <div className="orator-marquee-track">
            <div className="orator-marquee-content">
              <span>Students</span><b>•</b><span>Creators</span><b>•</b><span>Pastors</span><b>•</b>
              <span>Founders</span><b>•</b><span>Teachers</span><b>•</b><span>Presenters</span><b>•</b>
              <span>Job Seekers</span><b>•</b><span>Coaches</span><b>•</b>
            </div>
            <div className="orator-marquee-content" aria-hidden="true">
              <span>Students</span><b>•</b><span>Creators</span><b>•</b><span>Pastors</span><b>•</b>
              <span>Founders</span><b>•</b><span>Teachers</span><b>•</b><span>Presenters</span><b>•</b>
              <span>Job Seekers</span><b>•</b><span>Coaches</span><b>•</b>
            </div>
          </div>
        </div>
      </section>

      <div className="orator-between-section-cta">
        <Link to="/sign-up" className="landing-nav-cta orator-action-cta">
          Start Practicing - It's Free
        </Link>
      </div>

      <section className="landing-built-everyone telemarketing-card-section">
        <div className="landing-built-everyone-heading orator-centered-section-heading">
          <p className="practice-kicker">BUILT FOR EVERYONE</p>
          <h2>Speak clearly in any situation</h2>
        </div>

        <div className="landing-feature-grid">
          <article className="landing-feature-card">
            <h2>Speakers</h2>
            <p>
              Transform nerves into confidence. Practice speeches, pitches and presentations until
              you feel ready.
            </p>
            <Link
              to="/speaking-practice"
              className="practice-overview-text-link"
            >
              Explore
            </Link>
          </article>

          <article className="landing-feature-card">
            <h2>Creators</h2>
            <p>
              Never lose your place when recording. Read scripts smoothly while Orator follows your
              voice.
            </p>
          </article>

          <article className="landing-feature-card">
            <h2>Students</h2>
            <p>
              Ace presentations and project defenses. Practice delivery, timing and clarity before
              the big day.
            </p>
          </article>

          <article className="landing-feature-card">
            <h2>Telemarketing</h2>
            <p>
              Rehearse cold-call openers, product pitches, and follow-ups, then practice responding
              to common caller objections.
            </p>
            <Link
              to="/telemarketing"
              className="practice-overview-text-link"
            >
              Explore
            </Link>
          </article>
        </div>
      </section>

      <section className="landing-built-everyone telemarketing-card-section">
        <div className="landing-built-everyone-heading orator-centered-section-heading">
          <p className="practice-kicker">FEATURES</p>
          <h2>Why Orator?</h2>
        </div>

        <div className="landing-feature-grid">
          <article className="landing-feature-card">
            <h2>Smart Voice-Following Teleprompter</h2>
            <p>
              Paste your script and the indicator follows your voice as you read.
            </p>
          </article>

          <article className="landing-feature-card">
            <h2>Voice Typing</h2>
            <p>
              Speak naturally, Orator types for you. Perfect for drafting speeches fast.
            </p>
          </article>

          <article className="landing-feature-card">
            <h2>First-Class Mobile Experience</h2>
            <p>
              Optimized for mobile, practice anywhere.
            </p>
          </article>

          <article className="landing-feature-card">
            <h2>Telemarketing Call Practice</h2>
            <p>
              Rehearse ready-made call scripts, respond to simulated customer objections, and
              review pacing, filler words, and next-step asks.
            </p>
          </article>
        </div>
      </section>

      <div
        className="landing-hero-card hero-card-animate orator-feature-practice-card"
        role="img"
        aria-label="Live practice preview, word by word: Good communication grows through practice, patience, and a steady voice. Each rehearsal builds clarity, confidence, and connection."
      >
        <div className="mini-reader-header" aria-hidden="true">
          <span className="mini-reader-pill">
            <span className="mini-reader-live-dot" /> LIVE
          </span>
          <span className="mini-reader-pill mini-reader-pill-muted">SPEAKING PRACTICE</span>
        </div>
        <div className="mini-reader-quote" aria-hidden="true">
          {previewWords.map((word, index) => (
            <span
              key={`${index}-${word}`}
              className={`mini-reader-word ${index < activePreviewWord ? "spoken" : ""} ${index === activePreviewWord ? "current" : ""}`}
            >
              {word}
            </span>
          ))}
        </div>
        <div className="mini-reader-live-status" aria-hidden="true">
          <span>Following your voice</span>
          <span className="mini-reader-waveform">
            {[0, 1, 2, 3, 4, 5, 6].map((bar) => (
              <i key={bar} />
            ))}
          </span>
        </div>
        <div className="mini-reader-metrics" aria-hidden="true">
          <div><span>WPM</span><strong>128</strong></div>
          <div><span>Filler</span><strong>2</strong></div>
          <div><span>Focus</span><strong>96%</strong></div>
        </div>
      </div>

      <ul className="orator-practice-benefits" aria-label="Speaking practice benefits">
        <li>Free mic practice, anytime</li>
        <li>Real-time word tracking</li>
        <li>Clear pacing and filler feedback</li>
        <li>Designed for public speaking practice</li>
      </ul>

      <article className="landing-feature-card orator-language-feature-card">
        <p className="practice-kicker orator-language-feature-label">MULTIPLE LANGUAGES</p>
        <div className="orator-3d-globe" aria-label="Interactive Earth globe">
          <div className="orator-globe-tags orator-globe-tags-left" aria-hidden="true">
            <span className="orator-globe-tag"><i className="orator-flag-us" /> EN</span>
            <span className="orator-globe-tag"><i className="orator-flag-es" /> ES</span>
            <span className="orator-globe-tag"><i className="orator-flag-fr" /> FR</span>
          </div>
          <div className="orator-earth-globe-container">
            <InteractiveEarthGlobe />
          </div>
          <div className="orator-globe-tags orator-globe-tags-right" aria-hidden="true">
            <span className="orator-globe-tag"><i className="orator-flag-de" /> DE</span>
            <span className="orator-globe-tag"><i className="orator-flag-br" /> PT</span>
          </div>
        </div>
        <div className="orator-language-feature-copy">
          <h2>Practice in the language you speak</h2>
          <p>
            Orator supports English, Spanish, French, German, and Portuguese, with regional variants.
          </p>
        </div>
      </article>

      <section className="landing-built-everyone orator-community-carousel">
        <div className="landing-built-everyone-heading orator-centered-section-heading">
          <h2>Testimonials</h2>
          <h3>What our customers are saying</h3>
        </div>
        <article className="landing-feature-card orator-community-card">
          <button
            type="button"
            className="orator-carousel-arrow orator-carousel-arrow-prev"
            aria-label="Previous quote"
            onClick={() =>
              setActiveCommunityQuote((active) =>
                active === 0 ? communityQuotes.length - 1 : active - 1,
              )
            }
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="orator-community-quote"
            key={activeCommunityQuote}
            role="status"
            aria-live="polite"
          >
            <p>“{communityQuotes[activeCommunityQuote]!.quote}”</p>
            <span>{communityQuotes[activeCommunityQuote]!.source}</span>
          </div>

          <button
            type="button"
            className="orator-carousel-arrow orator-carousel-arrow-next"
            aria-label="Next quote"
            onClick={() =>
              setActiveCommunityQuote((active) => (active + 1) % communityQuotes.length)
            }
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="orator-carousel-dots" aria-label="Choose quote">
            {communityQuotes.map((_, index) => (
              <button
                type="button"
                key={index}
                className={index === activeCommunityQuote ? "active" : ""}
                aria-label={`Show quote ${index + 1}`}
                aria-current={index === activeCommunityQuote ? "true" : undefined}
                onClick={() => setActiveCommunityQuote(index)}
              />
            ))}
          </div>
        </article>
      </section>

      <section className="landing-built-everyone orator-pricing-section">
        <div className="landing-built-everyone-heading orator-pricing-heading orator-centered-section-heading">
          <p className="practice-kicker">PRICING</p>
          <h2>Choose the plan that's right for you</h2>
        </div>

        <div className="orator-pricing-toggle" role="tablist" aria-label="Billing period">
          {(["weekly", "monthly", "yearly"] as const).map((period) => (
            <button
              type="button"
              role="tab"
              aria-selected={activePricingPeriod === period}
              className={activePricingPeriod === period ? "active" : ""}
              key={period}
              onClick={() => setActivePricingPeriod(period)}
            >
              {pricingPlans[period].name}
              {period === "yearly" ? <span className="orator-pricing-badge">-20%</span> : null}
            </button>
          ))}
        </div>

        <div className="landing-feature-grid orator-pricing-grid">
          {(["weekly", "monthly", "yearly"] as const).map((period) => {
            const plan = pricingPlans[period];
            const active = activePricingPeriod === period;
            return (
              <article
                className={`landing-feature-card orator-pricing-card ${period === "monthly" ? "orator-pricing-popular" : ""} ${active ? "orator-pricing-active" : ""}`}
                key={period}
              >
                {period === "monthly" ? <span className="orator-pricing-popular-badge">POPULAR</span> : null}
                <h2>{plan.name}</h2>
                <div className="orator-pricing-price">
                  <strong>{plan.price}</strong>
                  <span>/ {plan.cadence}</span>
                </div>
                <p className="orator-pricing-billed">{plan.billed}</p>
                <p>{plan.description}</p>
                <ul className="orator-pricing-checklist">
                  <li><CheckCircle2 className="h-4 w-4" /> Full voice-following practice</li>
                  <li><CheckCircle2 className="h-4 w-4" /> Voice typing tools</li>
                  <li><CheckCircle2 className="h-4 w-4" /> Mobile and desktop access</li>
                </ul>
                <Link to="/billing" className="landing-nav-cta orator-pricing-button orator-action-cta">
                  Choose Plan
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="landing-plan-strip orator-centered-plan">
        <div>
          <p className="practice-kicker">FREE & PREMIUM</p>
          <h2>Everything you need to start, with room to grow.</h2>
        </div>

        <div className="landing-plan-list">
          <div>
            <strong>Free</strong>
            <span>Microphone practice</span>
          </div>
          <div>
            <strong>Premium</strong>
            <span>Analytics, saved passages, custom reading themes</span>
          </div>
        </div>
      </section>

      <section id="quick-answers" className="landing-feature-grid landing-faq-grid">
        <article className="landing-feature-card landing-faq-card">
          <div className="orator-centered-section-heading">
            <p className="practice-kicker orator-faq-heading">FAQ</p>
            <h2>Frequently asked questions</h2>
          </div>
          <Accordion type="single" collapsible>
            <AccordionItem value="account">
              <AccordionTrigger>Do I need an account to try Orator?</AccordionTrigger>
              <AccordionContent>
                Yes. You need an account to use Orator, so it can save your progress and practices.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="browsers">
              <AccordionTrigger>Which browsers work best?</AccordionTrigger>
              <AccordionContent>
                Edge and safari works best, firefox also work. Chrome is not very smooth yet
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="passage">
              <AccordionTrigger>Can I use my own passage?</AccordionTrigger>
              <AccordionContent>
                Yes. Paste or type your own speech, passage, or presentation.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="free">
              <AccordionTrigger>Is Orator free?</AccordionTrigger>
              <AccordionContent>
                Yes, to start. Core practice is free.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="phone">
              <AccordionTrigger>Does it work on phone?</AccordionTrigger>
              <AccordionContent>
                Yes. Works on phone, tablet, and laptop.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <Link to="/faqs" className="orator-view-all-faqs">
            View all FAQs →
          </Link>
        </article>
      </section>
    </main>
  );
}

function InteractiveEarthGlobe() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 320;
    const height = mount.clientHeight || 320;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 3.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load("/earth-texture.jpg");
    texture.colorSpace = THREE.SRGBColorSpace;

    const globe = new THREE.Group();
    globe.rotation.z = THREE.MathUtils.degToRad(-23.4);
    scene.add(globe);

    const geometry = new THREE.SphereGeometry(1.02, 64, 64);
    const material = new THREE.MeshPhongMaterial({
      map: texture,
      shininess: 12,
      specular: new THREE.Color(0x6f9fb2),
    });
    const sphere = new THREE.Mesh(geometry, material);
    globe.add(sphere);

    scene.add(new THREE.AmbientLight(0xbdd8e4, 1.55));
    const sunlight = new THREE.DirectionalLight(0xffffff, 2.1);
    sunlight.position.set(3.5, 2.5, 4);
    scene.add(sunlight);

    let dragging = false;
    let previousX = 0;
    let previousY = 0;

    const startDrag = (event: PointerEvent) => {
      dragging = true;
      previousX = event.clientX;
      previousY = event.clientY;
      renderer.domElement.setPointerCapture(event.pointerId);
      renderer.domElement.style.cursor = "grabbing";
    };
    const moveDrag = (event: PointerEvent) => {
      if (!dragging) return;
      const deltaX = event.clientX - previousX;
      const deltaY = event.clientY - previousY;
      previousX = event.clientX;
      previousY = event.clientY;
      globe.rotation.y += deltaX * 0.006;
      globe.rotation.x = THREE.MathUtils.clamp(globe.rotation.x + deltaY * 0.003, -0.25, 0.25);
    };
    const stopDrag = (event: PointerEvent) => {
      dragging = false;
      if (renderer.domElement.hasPointerCapture(event.pointerId)) {
        renderer.domElement.releasePointerCapture(event.pointerId);
      }
      renderer.domElement.style.cursor = "grab";
    };

    renderer.domElement.style.cursor = "grab";
    renderer.domElement.style.touchAction = "pan-y";
    renderer.domElement.addEventListener("pointerdown", startDrag);
    renderer.domElement.addEventListener("pointermove", moveDrag);
    renderer.domElement.addEventListener("pointerup", stopDrag);
    renderer.domElement.addEventListener("pointercancel", stopDrag);

    let frame = 0;
    const animate = () => {
      frame = window.requestAnimationFrame(animate);
      if (!dragging) globe.rotation.y += 0.0018;
      renderer.render(scene, camera);
    };
    animate();

    const resize = () => {
      const nextWidth = mount.clientWidth || 320;
      const nextHeight = mount.clientHeight || 320;
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight);
    };
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      renderer.domElement.removeEventListener("pointerdown", startDrag);
      renderer.domElement.removeEventListener("pointermove", moveDrag);
      renderer.domElement.removeEventListener("pointerup", stopDrag);
      renderer.domElement.removeEventListener("pointercancel", stopDrag);
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="orator-earth-canvas" ref={mountRef} aria-label="Interactive Earth globe" />;
}
