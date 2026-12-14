"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({
        type: "error",
        text: "Please complete your name, email, and message.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setStatus({
        type: "success",
        text: "Message received. Our Labour Bottles showroom team will respond shortly.",
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Unable to send message. Please call 0000.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
          {/* Showroom Contact Card */}
          <div className="glass-surface flex flex-col justify-between rounded-2xl p-5 sm:rounded-3xl sm:p-9 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-white/80 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E62429]" />
                Flagship Concierge
              </span>
              <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white">
                Contact Labour Bottles
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/60">
                Inquiries about bulk orders, custom TITAN HYDRA team finishes,
                or Cash on Delivery orders? Reach our desk directly.
              </p>

              <div className="mt-8 space-y-3.5">
                <div className="flex items-center gap-4 rounded-2xl border border-white/[0.09] bg-white/[0.03] p-4 backdrop-blur-md">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-[#E62429]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium tracking-wider text-white/45 uppercase">
                      Official Phone
                    </span>
                    <p className="font-display text-xl font-bold tracking-widest text-white">
                      0000
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/[0.09] bg-white/[0.03] p-4 backdrop-blur-md">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium tracking-wider text-white/45 uppercase">
                      Store Address
                    </span>
                    <p className="font-display text-xl font-bold tracking-widest text-white">
                      XYZ
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/[0.09] bg-white/[0.03] p-4 backdrop-blur-md">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white/80">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium tracking-wider text-white/45 uppercase">
                      Showroom Hours
                    </span>
                    <p className="text-sm font-semibold text-white">
                      Daily • 9:00 AM – 10:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-surface rounded-2xl p-5 sm:rounded-3xl sm:p-9 lg:col-span-7">
            <h3 className="font-display text-2xl font-bold tracking-tight text-white">
              Send an Inquiry
            </h3>
            <p className="mt-1.5 text-sm text-white/55">
              Every message is saved directly to our customer care database.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-white/65"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-white/14 bg-white/[0.04] px-4 py-3 text-base text-white placeholder-white/30 backdrop-blur-md transition-colors focus:border-white/55 focus:bg-white/[0.06] focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-medium tracking-wide text-white/65"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#E62429]" />
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/14 bg-white/[0.04] px-4 py-3 text-base text-white placeholder-white/30 backdrop-blur-md transition-colors focus:border-white/55 focus:bg-white/[0.06] focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-medium tracking-wide text-white/65"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-[#E62429]" />
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your order or inquiry..."
                  className="w-full resize-none rounded-xl border border-white/14 bg-white/[0.04] px-4 py-3 text-base text-white placeholder-white/30 backdrop-blur-md transition-colors focus:border-white/55 focus:bg-white/[0.06] focus:outline-none sm:text-sm"
                />
              </div>

              {status && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-medium ${
                    status.type === "success"
                      ? "border-white/30 bg-white/[0.08] text-white"
                      : "border-[#E62429]/60 bg-[#E62429]/15 text-white"
                  }`}
                >
                  {status.type === "success" && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E62429]" />
                  )}
                  <span>{status.text}</span>
                </motion.div>
              )}

              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ scale: submitting ? 1 : 1.015 }}
                whileTap={{ scale: submitting ? 1 : 0.98 }}
                className="font-display inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-xs font-bold tracking-[0.14em] text-[#08080A] uppercase transition-colors hover:bg-[#E62429] hover:text-white disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
