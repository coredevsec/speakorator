import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { SiteNavbar } from "../components/site-navbar";
import { supabase } from "../lib/supabase";
import { PracticePage } from "./practice";

export const Route = createFileRoute("/telemarketing")({
  head: () => ({
    meta: [
      { title: "Telemarketing Call Practice | Orator by Corenator" },
      {
        name: "description",
        content:
          "Rehearse cold-call openers, product pitches, and follow-up scripts in multiple languages with Orator's voice-following practice and simulated caller roleplay.",
      },
      { property: "og:title", content: "Telemarketing Call Practice | Orator by Corenator" },
      { property: "og:site_name", content: "Orator by Corenator" },
      {
        property: "og:description",
        content:
          "Practice sales calls in multiple supported languages with voice-following scripts, prepared caller objections, and delivery review.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://orator.corenator.com/telemarketing" },
      { property: "og:image", content: "https://orator.corenator.com/apple-touch-icon.png" },
      { property: "og:image:alt", content: "Orator by Corenator logo" },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "180" },
      { property: "og:image:height", content: "180" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://orator.corenator.com/apple-touch-icon.png" },
      { name: "twitter:image:alt", content: "Orator by Corenator logo" },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: "https://orator.corenator.com/telemarketing" }],
  }),
  component: TelemarketingPage,
});

const telemarketingStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://orator.corenator.com/telemarketing#webpage",
  url: "https://orator.corenator.com/telemarketing",
  name: "Telemarketing Call Practice | Orator by Corenator",
  description:
    "Rehearse cold-call openers, product pitches, and follow-up scripts with voice-following practice and prepared browser-voiced caller objections.",
  isPartOf: {
    "@type": "WebSite",
    name: "Orator by Corenator",
    url: "https://orator.corenator.com/",
  },
};

function TelemarketingPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (active) setIsAuthenticated(Boolean(data.session));
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(Boolean(session));
    });
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(telemarketingStructuredData) }}
      />
      {isAuthenticated ? (
        <PracticePage initialMode="telemarketing" />
      ) : (
        <main className="landing-page telemarketing-public-page">
          <SiteNavbar brandText="Orator" brandTo="/" showMenu={false} landingMenu />
          <section className="practice-page mx-auto max-w-5xl px-6 py-12">
            <div className="practice-intro">
              <p className="practice-kicker">TELEMARKETING PRACTICE</p>
              <h1>
                Practice your next <span className="practice-intro-accent">call</span>
              </h1>
              <p>
                Rehearse cold-call openers, product pitches, and follow-up scripts with a
                voice-following teleprompter. Practice responding to prepared customer objections
                and review your delivery at your own pace.
              </p>
            </div>
            <section className="practice-seo-content" aria-labelledby="telemarketing-intro-heading">
              <article className="practice-mode-explainer">
                <span className="practice-mode-label">TELEMARKETING</span>
                <h2 id="telemarketing-intro-heading">Telemarketing practice</h2>
                <p>
                  Choose Telemarketing to rehearse a cold-call opener, product pitch, or follow-up
                  script. Optional caller roleplay speaks prepared customer objections, listens for
                  your reply, and resumes the script after a brief pause. The caller uses fixed
                  browser-voiced prompts; response cues are heuristic, not generative AI or a
                  judgment of a real customer.
                </p>
              </article>
            </section>
            <div className="workspace-start-actions mt-8">
              <Link to="/sign-up" className="start-reading-button">
                Create your free account
              </Link>
            </div>
            <p className="telemarketing-roleplay-note mt-3 text-center">
              An account is required to start a practice session.
            </p>
          </section>
        </main>
      )}
    </>
  );
}