import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";
import { Link } from "react-router-dom";

const COOKIE_CONSENT_KEY = "apostolic-carmel-cookie-consent";

export const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const savedConsent = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!savedConsent) {
      setIsVisible(true);
    }
  }, []);

  const handleChoice = (choice: "accepted" | "declined") => {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, choice);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[120] px-4 pb-4 md:px-6 md:pb-6">
      <div className="mx-auto max-w-4xl rounded-3xl border border-border/70 bg-card/95 p-5 shadow-elegant backdrop-blur md:p-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-accent">
              <Cookie size={16} />
              Cookie Notice
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold text-primary md:text-3xl">
              We use cookies to improve your visit.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              This website uses cookies to support essential site functions, understand traffic, and
              improve the experience for students, parents, and visitors. Read our{" "}
              <Link to="/privacy-policy" className="text-primary underline underline-offset-4">
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => handleChoice("declined")}
              className="inline-flex items-center justify-center rounded-full border border-border bg-background px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-secondary"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-card"
            >
              Accept Cookies
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
