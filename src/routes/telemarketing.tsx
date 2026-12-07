import { createFileRoute } from "@tanstack/react-router";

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
      {
        property: "og:description",
        content:
          "Practice sales calls in multiple supported languages with voice-following scripts, prepared caller objections, and delivery review.",
      },
      { property: "og:type", content: "website" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: TelemarketingPage,
});

function TelemarketingPage() {
  return <PracticePage initialMode="telemarketing" />;
}