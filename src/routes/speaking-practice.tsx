import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteNavbar } from "../components/site-navbar";

const pageUrl = "https://orator.corenator.com/speaking-practice";
const pageTitle = "Speaking Practice Online | Orator by Corenator";
const pageDescription =
  "Practice speeches, presentations, and passages with Orator's voice-following teleprompter. Follow your words as you read aloud and review pace, pauses, and filler words.";

export const Route = createFileRoute("/speaking-practice")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { name: "robots", content: "index, follow" },
      { property: "og:site_name", content: "Orator by Corenator" },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl },
      { property: "og:image", content: "https://orator.corenator.com/apple-touch-icon.png" },
      { property: "og:image:alt", content: "Orator by Corenator logo" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://orator.corenator.com/apple-touch-icon.png" },
      { name: "twitter:image:alt", content: "Orator by Corenator logo" },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
  }),
  component: SpeakingPracticePage,
});

const speakingPracticeStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${pageUrl}#webpage`,
  url: pageUrl,
  name: pageTitle,
  description: pageDescription,
  isPartOf: {
    "@type": "WebSite",
    "@id": "https://orator.corenator.com/#website",
    name: "Orator by Corenator",
    url: "https://orator.corenator.com/",
  },
  about: {
    "@type": "SoftwareApplication",
    name: "Orator by Corenator",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    url: "https://orator.corenator.com/",
  },
};

function SpeakingPracticePage() {
  return (
    <main className="landing-page speaking-practice-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakingPracticeStructuredData) }}
      />
      <SiteNavbar brandText="Orator" brandTo="/" showMenu={false} landingMenu />
      <section className="practice-page mx-auto max-w-5xl px-6 py-12">
        <div className="practice-intro">
          <p className="practice-kicker">SPEAKING PRACTICE</p>
          <h1>
            Practice your next <span className="practice-intro-accent">speech</span>
          </h1>
          <p>
            Rehearse a presentation, speech, or passage with a voice-following teleprompter. Orator
            keeps your place as you read aloud, so you can focus on delivering one thought at a time.
          </p>
        </div>

        <section className="practice-seo-content" aria-labelledby="speaking-overview-heading">
          <article className="practice-mode-explainer">
            <span className="practice-mode-label">SPEAKING</span>
            <h2 id="speaking-overview-heading">Speaking practice online with a voice-following teleprompter</h2>
            <p>
              Paste your own script or choose a sample passage. As you read aloud, Orator follows your
              voice and highlights your place in the text. After practice, review speaking pace,
              pauses, and filler words to choose one clear improvement for your next rehearsal.
            </p>
          </article>
        </section>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <article className="feature-step feature-step-1">
            <span className="feature-step-label">FOLLOW</span>
            <h2>Keep your place</h2>
            <p>Track each word as you speak instead of looking away to find your line.</p>
          </article>
          <article className="feature-step feature-step-2">
            <span className="feature-step-label">REHEARSE</span>
            <h2>Practice your material</h2>
            <p>Bring a speech or presentation, or begin with a sample passage.</p>
          </article>
          <article className="feature-step feature-step-3">
            <span className="feature-step-label">REVIEW</span>
            <h2>Choose what to improve</h2>
            <p>Review pace, pauses, and filler words after your speaking session.</p>
          </article>
        </div>

        <div className="workspace-start-actions mt-8">
          <Link to="/sign-up" className="start-reading-button">
            Create your free account
          </Link>
        </div>
        <p className="telemarketing-roleplay-note mt-3 text-center">
          An account is required to start a practice session. Live speech recognition also requires
          browser support and microphone permission.
        </p>
      </section>
    </main>
  );
}