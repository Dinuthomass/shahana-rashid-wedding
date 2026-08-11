"use client";

import { FormEvent, useEffect, useState } from "react";
import { Loader2, MessageCircleHeart, Send, Sparkles } from "lucide-react";

interface Wish {
  id: string;
  name: string;
  message: string;
  createdAt: string;
}

type LoadState = "loading" | "ready" | "error";

function formatWishDate(iso: string) {
  try {
    return new Date(iso).toLocaleString("en-US", {
      month: "numeric",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  } catch {
    return "";
  }
}

const fieldClasses =
  "w-full rounded-xl border border-gold/30 bg-emerald-deeper/40 px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 outline-none transition-colors focus:border-gold/70 focus:bg-emerald-deeper/60";

export default function GuestWishes() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [loadState, setLoadState] = useState<LoadState>("loading");

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [justSent, setJustSent] = useState(false);

  useEffect(() => {
    loadWishes();
  }, []);

  async function loadWishes() {
    setLoadState("loading");
    try {
      const res = await fetch("/api/wishes", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load");
      const data = await res.json();
      setWishes(Array.isArray(data.wishes) ? data.wishes : []);
      setLoadState("ready");
    } catch {
      setLoadState("error");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setJustSent(false);

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage) {
      setFormError("Please share your name and a wish for the couple.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmedName, message: trimmedMessage }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.error || "Could not send your wish. Please try again.");
      }

      setWishes((prev) => [data.wish, ...prev]);
      setName("");
      setMessage("");
      setJustSent(true);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Could not send your wish. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="relative px-4 py-14 sm:py-20">
      <div className="mx-auto mb-9 flex max-w-md items-center gap-3">
        <span className="h-px flex-1 border-t border-dashed border-gold/40" />
        <span className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.35em] text-gold-bright">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
          Guest Wishes
          <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
        </span>
        <span className="h-px flex-1 border-t border-dashed border-gold/40" />
      </div>

      {/* Send a wish */}
      <div className="mx-auto max-w-xl rounded-2xl border border-gold/30 bg-emerald-dark/40 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.35)] sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            maxLength={60}
            className={fieldClasses}
            aria-label="Your name"
          />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Your wish for the couple*"
            maxLength={500}
            rows={3}
            className={`${fieldClasses} resize-none`}
            aria-label="Your wish for the couple"
          />

          {formError && (
            <p className="text-xs text-rose-300" role="alert">
              {formError}
            </p>
          )}
          {justSent && !formError && (
            <p className="text-xs text-gold-bright">
              Thank you — your wish has been added below. 💛
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 bg-gold px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-dark shadow-[0_6px_18px_rgba(0,0,0,0.35)] transition-colors hover:bg-gold-bright disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
              ) : (
                <Send className="h-4 w-4" strokeWidth={2} />
              )}
              Send Wish
            </button>
          </div>
        </form>
      </div>

      {/* Wishes list */}
      <div className="mx-auto mt-8 max-w-xl">
        {loadState === "loading" && (
          <div className="flex items-center justify-center gap-2 py-8 text-sm text-ivory/60">
            <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
            Loading wishes…
          </div>
        )}

        {loadState === "error" && (
          <div className="rounded-xl border border-rose-400/30 bg-rose-950/20 px-5 py-6 text-center text-sm text-ivory/70">
            Couldn&apos;t load wishes right now.{" "}
            <button
              type="button"
              onClick={loadWishes}
              className="font-semibold text-gold-bright underline underline-offset-2"
            >
              Try again
            </button>
          </div>
        )}

        {loadState === "ready" && wishes.length === 0 && (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-gold/30 px-5 py-9 text-center">
            <MessageCircleHeart className="h-6 w-6 text-gold-soft" strokeWidth={1.5} />
            <p className="text-sm italic text-ivory/60">
              No wishes yet — be the first to send your blessings!
            </p>
          </div>
        )}

        {loadState === "ready" && wishes.length > 0 && (
          <div className="max-h-96 space-y-4 overflow-y-auto scroll-smooth pr-2">
            {wishes.map((wish) => (
              <div
                key={wish.id}
                className="rounded-xl border border-gold/20 bg-emerald-dark/30 px-5 py-4 text-left"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-ivory">{wish.name}</p>
                  <p className="shrink-0 text-[11px] text-gold-soft/70">
                    {formatWishDate(wish.createdAt)}
                  </p>
                </div>
                <p className="mt-1.5 text-sm italic leading-relaxed text-ivory/80">
                  {wish.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}