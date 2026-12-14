import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteNavbar } from "../components/site-navbar";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Orator | Making confident speakers" },
      {
        name: "description",
        content:
          "Learn how Corenator built Orator for speaking and telemarketing practice, with voice-following scripts, simulated caller objections, and feedback on pace and filler words.",
      },
      { property: "og:title", content: "About Orator | Speaking and call practice" },
      {
        property: "og:description",
        content:
          "Discover Orator's voice-following speaking practice and Telemarketing mode with ready-made call scripts and a simulated caller.",
      },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: "https://orator.corenator.com/about" }],
  }),
  component: AboutPage,
});

const languages = [
  "English (United States)",
  "English (United Kingdom)",
  "English (Australia)",
  "English (India)",
  "Spanish (Spain)",
  "Spanish (Mexico)",
  "French",
  "German",
  "Portuguese (Brazil)",
];

const aboutStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://orator.corenator.com/about#about-page",
      url: "https://orator.corenator.com/about",
      name: "About Orator",
      description:
        "Orator helps people rehearse speeches, presentations, and telemarketing calls with voice-following practice, ready-made scripts, and simulated caller objections.",
      mainEntity: { "@id": "https://www.corenator.com/#organization" },
    },
    {
      "@type": "Organization",
      "@id": "https://www.corenator.com/#organization",
      name: "Corenator",
      url: "https://www.corenator.com/",
      description:
        "A company building technology, entertainment, and stories that connect people, brands, and culture.",
      email: "support@corenator.com",
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.corenator.com/orator#software",
      name: "Orator by Corenator",
      url: "https://www.corenator.com/orator",
      sameAs: ["https://orator.corenator.com/"],
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      creator: { "@id": "https://www.corenator.com/#organization" },
      publisher: { "@id": "https://www.corenator.com/#organization" },
      description:
        "A web app for public-speaking and telemarketing practice with a voice-following teleprompter, ready-made call scripts, simulated browser-voiced caller objections, and delivery feedback.",
    },
  ],
};

function AboutPage() {
  return (
    <main className="landing-page about-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutStructuredData) }}
      />
      <SiteNavbar brandText="Orator" brandTo="/" showMenu={false} landingMenu>
        <nav className="landing-nav" aria-label="Account actions">
          <Link to="/sign-up" className="landing-nav-cta orator-get-started" style={{ color: "#0a1a27" }}>
            Get Started
          </Link>
        </nav>
      </SiteNavbar>

      <section className="about-hero">
        <p className="practice-kicker">OUR STORY</p>
        <h1>Making confident speakers</h1>
        <p>
          Orator helps people prepare for speeches, presentations, and customer calls. Practice with
          voice-following scripts, understand your delivery, and rehearse a response to common call
          objections.
        </p>
      </section>

      <section className="about-builder" aria-labelledby="about-builder-heading">
        <p className="practice-kicker">BUILT BY CORENATOR</p>
        <h2 id="about-builder-heading">Orator is a Corenator product</h2>
        <p>
          Corenator built Orator to help people become more confident speakers through practical,
          guided rehearsal. Orator brings voice-following practice and clear feedback together in
          one place.
        </p>
      </section>

      <section className="about-story">
        <article className="about-story-row">
          <div className="about-story-image" aria-label="The fear of public speaking">
            <img src="/started.jpeg" alt="A person beginning their public speaking journey" />
          </div>
          <div className="about-story-copy">
            <p className="practice-kicker">IT STARTED WITH A FEAR</p>
            <h2>It started with a fear of public speaking</h2>
            <p>
              Many people know what they want to say, but lose their place, rush through important
              ideas, or lean on filler words once they begin speaking. Practicing alone in front of a
              mirror can help with repetition, but it is difficult to notice every habit while also
              trying to deliver the message. Orator was shaped around that everyday challenge: give
              people a calm place to rehearse aloud, stay connected to their script, and pay closer
              attention to how their words are landing.
            </p>
          </div>
        </article>

        <article className="about-story-row">
          <div className="about-story-image" aria-label="Practice without feedback">
            <img src="/prob.jpeg" alt="A speaker practicing without clear feedback" />
          </div>
          <div className="about-story-copy">
            <p className="practice-kicker">THEN CAME THE PROBLEM</p>
            <h2>Practice needed a clearer next step</h2>
            <p>
              People prepared for interviews, presentations, school, church, and work, yet often had
              no practical way to review a rehearsal. Without a coach beside them, it was easy to
              wonder whether the pace was clear, whether pauses felt natural, or which parts needed
              another run-through. That uncertainty can make preparation feel like repeating the same
              passage without direction. Orator brings the script and useful delivery cues into one
              practice space, helping speakers choose a manageable next improvement.
            </p>
          </div>
        </article>

        <article className="about-story-row">
          <div className="about-story-image" aria-label="Orator practice solution">
            <img src="/built.jpeg" alt="Orator AI speaking practice in use" />
          </div>
          <div className="about-story-copy">
            <p className="practice-kicker">SO WE BUILT ORATOR</p>
            <h2>Practice with useful AI feedback</h2>
            <p>
              Bring a speech, presentation, or sample passage into Orator and read it aloud while
              voice-following keeps your place in view. Practice can surface delivery details such as
              pace, clarity, filler words, and pauses, giving you something specific to notice on the
              next attempt. Rather than asking you to perfect everything at once, Orator makes it
              easier to repeat a section, adjust your approach, and build a steadier delivery over
              time. The aim is useful rehearsal that still sounds like you.
            </p>
          </div>
        </article>

        <article className="about-story-row">
          <div className="about-story-image" aria-label="People using Orator today">
            <img src="/wwrn.jpeg" alt="People becoming confident with Orator" />
          </div>
          <div className="about-story-copy">
            <p className="practice-kicker">WHERE WE ARE NOW</p>
            <h2>Confidence for the moments that matter</h2>
            <p>
              Orator supports people preparing for presentations, interviews, exams, sermons,
              creative projects, and everyday conversations. Each person can bring their own words,
              practice at a comfortable pace, and return to sections that need more attention. The
              goal is not to make every speaker sound the same; it is to help people feel more ready
              to express their own ideas clearly when the moment arrives. Small, repeatable sessions
              can turn preparation into a more familiar routine.
            </p>
          </div>
        </article>

        <article className="about-story-row">
          <div className="about-story-image" aria-label="Orator telemarketing practice">
            <img
              src="/tele.jpeg"
              alt="A caller rehearsing a telemarketing conversation with a customer objection prompt"
            />
          </div>
          <div className="about-story-copy">
            <p className="practice-kicker">TELEMARKETING PRACTICE</p>
            <h2>Rehearse the call, not just the pitch</h2>
            <p>
              Telemarketing mode gives call practice its own place, with ready-made cold-call,
              product-pitch, and follow-up scripts to help you get started. Turn on the optional
              caller roleplay and Orator pauses at selected points to speak a prepared customer
              objection through your browser's voice. It then listens for your response and returns
              to the same place in the script after you pause. You can practice the opening, keep a
              calm pace, and work on a clear next-step ask. The caller uses fixed prompts, not
              generative AI, so each session is structured rather than open-ended.
            </p>
          </div>
        </article>
      </section>

      <section className="about-languages">
        <p className="practice-kicker">SUPPORTED LANGUAGES</p>
        <h2>Practice in your language</h2>
        <div className="about-language-grid">
          {languages.map((language) => (
            <span key={language}>{language}</span>
          ))}
        </div>
        <p className="about-account-note">
          Note: Users need an account to use Orator so it can save progress and practices.
        </p>
      </section>

      <blockquote className="about-quote">
        <p>“Confidence is not about never feeling nervous. It is about knowing you can take the next word forward.”</p>
      </blockquote>

      <section className="about-cta">
        <h2>Ready to make your next words count?</h2>
        <div className="about-cta-actions">
          <span className="about-cta-item">
            <span className="about-cta-lead">Ready to try Orator?</span>{" "}
            <Link to="/sign-up" className="about-cta-text-link">Get started</Link>
          </span>
          <span className="about-cta-item">
            <span className="about-cta-lead">Have a question?</span>{" "}
            <a href="mailto:support@corenator.com" className="about-cta-text-link">Get in touch</a>
          </span>
        </div>
      </section>
    </main>
  );
}
