"use client";

import { FormEvent, useEffect, useState } from "react";
import { BAKE_DROP_MESSAGES, isValidBakeDropEmail, type BakeDropSignupStatus } from "@/lib/bake-drop/email";

const BAKE_DROP_HASH = "#bake-drop-list";

function isBakeDropHref(href: string) {
  try {
    const url = new URL(href, window.location.origin);
    return url.pathname === "/" && url.hash === BAKE_DROP_HASH;
  } catch {
    return href === BAKE_DROP_HASH || href === `/${BAKE_DROP_HASH}`;
  }
}

function scrollToBakeDropSignup() {
  const section = document.getElementById("bake-drop-list");
  const input = document.getElementById("bake-drop-email");
  section?.scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => {
    input?.focus({ preventScroll: true });
  }, 80);
}

type FormState = "idle" | "submitting" | BakeDropSignupStatus;

const stateStyles: Record<Exclude<FormState, "idle" | "submitting">, string> = {
  success: "bg-[var(--color-state-success-bg)] text-[var(--color-state-success-text)]",
  "already-subscribed": "bg-[var(--color-state-info-bg)] text-[var(--color-state-info-text)]",
  invalid: "bg-[var(--color-state-error-bg)] text-[var(--color-state-error-text)]",
  error: "bg-[var(--color-state-error-bg)] text-[var(--color-state-error-text)]"
};

export function BakeDropSignup({ hotplateUrl }: { hotplateUrl: string }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest("a");
      if (!link || window.location.pathname !== "/") return;
      if (!isBakeDropHref(link.getAttribute("href") ?? "")) return;
      event.preventDefault();
      if (window.location.hash !== BAKE_DROP_HASH) {
        window.history.pushState(null, "", BAKE_DROP_HASH);
      }
      scrollToBakeDropSignup();
    };

    const onHashChange = () => {
      if (window.location.hash === BAKE_DROP_HASH) scrollToBakeDropSignup();
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", onHashChange);
    if (window.location.hash === BAKE_DROP_HASH) {
      window.requestAnimationFrame(scrollToBakeDropSignup);
    }

    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValidBakeDropEmail(email)) {
      setState("invalid");
      setMessage(BAKE_DROP_MESSAGES.invalid);
      return;
    }

    setState("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/bake-drop-signup", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email })
      });
      const payload = (await response.json()) as { status?: BakeDropSignupStatus; message?: string };
      const nextState = payload.status ?? "error";
      setState(nextState);
      setMessage(payload.message ?? BAKE_DROP_MESSAGES.error);
      if (nextState === "success" || nextState === "already-subscribed") {
        setEmail("");
      }
    } catch {
      setState("error");
      setMessage(BAKE_DROP_MESSAGES.error);
    }
  }

  return (
    <section id="bake-drop-list" className="scroll-mt-24 px-5 pb-10">
      <div className="mx-auto max-w-6xl rounded-[16px] border border-border-warm bg-cream-soft p-5 shadow-card md:p-6">
        <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <h2 className="font-serif text-3xl text-espresso md:text-[2rem]">Join the Bake Drop List</h2>
            <p className="mt-2 text-sm leading-6 text-ink-muted md:text-base">
              Get email reminders before pre-orders close Thursday at 6 PM.
            </p>
          </div>
          <form onSubmit={onSubmit} className="grid gap-3" noValidate>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="sr-only" htmlFor="bake-drop-email">
                Email address
              </label>
              <input
                id="bake-drop-email"
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (state !== "idle" && state !== "submitting") {
                    setState("idle");
                    setMessage("");
                  }
                }}
                className="min-h-12 flex-1 rounded-[10px] border border-border-warm bg-white px-4 text-sm text-espresso outline-none placeholder:text-ink-muted/70"
                disabled={state === "submitting"}
              />
              <button
                type="submit"
                disabled={state === "submitting"}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-rust px-6 text-sm font-bold text-white transition hover:bg-rust-hover disabled:opacity-70"
              >
                {state === "submitting" ? "Signing up…" : "Sign Up"}
              </button>
            </div>
            <p className="text-sm text-ink-muted">
              Prefer text alerts?{" "}
              <a href={hotplateUrl} target="_blank" rel="noreferrer" className="font-semibold text-copper underline underline-offset-4">
                Join on Hotplate
              </a>
            </p>
            {state !== "idle" && state !== "submitting" ? (
              <p role="status" className={`rounded-full px-4 py-2 text-sm font-semibold ${stateStyles[state]}`}>
                {message}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
