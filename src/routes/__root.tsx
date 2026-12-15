import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Facebook, Instagram, Linkedin } from "lucide-react";

import appCss from "../styles.css?url";
import legalCss from "../legal.css?url";
import responsiveCss from "../responsive-overrides.css?url";

const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://orator.corenator.com/#website",
  name: "Orator by Corenator",
  alternateName: ["Orator", "Orator by Corenator"],
  url: "https://orator.corenator.com/",
};

function NotFoundComponent() {
  return (
    <main className="not-found-page" aria-labelledby="not-found-title">
      <div className="not-found-inner">
        <Link to="/" className="not-found-brand" aria-label="Orator by Corenator home">
          <img src="/orator-mark.svg" alt="" />
          <span>Orator <small>by Corenator</small></span>
        </Link>
        <div className="not-found-copy">
          <p className="not-found-kicker">A PAUSE IN THE REHEARSAL</p>
          <p className="not-found-code" aria-hidden="true">404</p>
          <h1 id="not-found-title">This page missed its cue.</h1>
          <p className="not-found-description">
            The page may have moved, or the address may be off. Let’s get you back to your next
            great delivery.
          </p>
          <div className="not-found-actions">
            <Link to="/" className="not-found-primary">Back to Orator</Link>
            <Link to="/support" className="not-found-secondary">Visit support</Link>
          </div>
        </div>
        <p className="not-found-footer">SPEAK CLEARLY. BE HEARD.</p>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Orator | Read Aloud, Word by Word" },
      {
        name: "description",
        content:
          "A reading coach that highlights each word as you speak it, helping you become a confident public speaker.",
      },
      { name: "author", content: "Corenator" },
      { property: "og:site_name", content: "Orator by Corenator" },
      { property: "og:title", content: "Orator by Corenator | Read Aloud, Word by Word" },
      {
        property: "og:description",
        content:
          "A reading coach that highlights each word as you speak it, helping you become a confident public speaker.",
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
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "stylesheet",
        href: responsiveCss,
      },
      {
        rel: "stylesheet",
        href: legalCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "icon", href: "/orator-mark.svg", type: "image/svg+xml", sizes: "any" },
      { rel: "icon", href: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
      {
        rel: "apple-touch-icon",
        href: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600;8..60,700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData) }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({
    select: (state) => state.location.pathname.replace(/\/+$/, "") || "/",
  });
  const workspaceRoutes = ["/practice", "/saved-practices", "/settings", "/billing", "/voice-typing"];

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      {!workspaceRoutes.includes(pathname) && <SiteFooter />}
    </QueryClientProvider>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-main">
          <div className="site-footer-brand">
            <Link to="/" className="site-footer-brand-link">
              <span className="brand-mark-frame">
                <img src="/orator-mark.svg" alt="" className="brand-mark-image" />
              </span>
              <span>Orator</span>
            </Link>
            <div className="site-footer-brand-meta">
              <a href="https://corenator.com" target="_blank" rel="noopener noreferrer">By Corenator</a>
            </div>
          </div>

          <nav className="site-footer-columns" aria-label="Footer navigation">
            <div>
              <strong>Products</strong>
              <Link to="/practice" search={{ tab: "speaking" }}>Practice Session</Link>
              <Link to="/saved-practices">Library</Link>
              <Link to="/voice-typing">Voice Typing</Link>
              <Link to="/sign-up">Telemarketing</Link>
            </div>
            <div>
              <strong>Company</strong>
              <Link to="/about">About</Link>
              <Link to="/blog">Blog</Link>
              <Link to="/pricing">Pricing</Link>
            </div>
            <div>
              <strong>Help</strong>
              <Link to="/support">Support</Link>
              <Link to="/faqs">Help Center</Link>
              <Link to="/status">Status</Link>
            </div>
            <div>
              <strong>Legal</strong>
              <Link to="/terms">Terms of Use</Link>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </div>
          </nav>
        </div>

        <div className="site-footer-bottom">
          <p className="site-footer-copy">
            <span className="site-footer-copyright" aria-hidden="true">©</span>{" "}
            Corenator 2026
          </p>
          <nav className="site-footer-links site-footer-socials" aria-label="Social media links">
            <a
              href="https://www.instagram.com/orator.teleprompter?lqvp=aXBpZWZwZ2k4M2lt&utm_source=qr"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="https://x.com/oratortelepromp?s=11"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
            >
              <svg
                className="site-footer-social-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z"
                  fill="currentColor"
                />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/orator.ai/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/company/orator-teleprompter"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
