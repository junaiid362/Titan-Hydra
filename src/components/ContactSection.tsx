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
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Showroom Contact Card */}
          <div className="glass-surface flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4A853]/35 bg-[#D4A853]/12 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#D4A853] uppercase">
                Flagship Concierge
              </span>
              <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#F5F2EB]">
                Contact Labour Bottles
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F5F2EB]/60">
                Inquiries about bulk orders, custom TITAN HYDRA team finishes,
                or Cash on Delivery orders? Reach our desk directly.
              </p>

              <div className="mt-8 space-y-3.5">
                <div className="flex items-center gap-4 rounded-2xl border border-[#F5F2EB]/[0.09] bg-[#F5F2EB]/[0.03] p-4 backdrop-blur-md">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4A853]/35 bg-[#D4A853]/12 text-[#D4A853]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium tracking-wider text-[#F5F2EB]/45 uppercase">
                      Official Phone
                    </span>
                    <p className="font-display text-xl font-bold tracking-widest text-[#F5F2EB]">
                      0000
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-[#F5F2EB]/[0.09] bg-[#F5F2EB]/[0.03] p-4 backdrop-blur-md">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F5F2EB]/15 bg-[#F5F2EB]/[0.06] text-[#F5F2EB]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium tracking-wider text-[#F5F2EB]/45 uppercase">
                      Store Address
                    </span>
                    <p className="font-display text-xl font-bold tracking-widest text-[#F5F2EB]">
                      XYZ
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-[#F5F2EB]/[0.09] bg-[#F5F2EB]/[0.03] p-4 backdrop-blur-md">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F5F2EB]/15 bg-[#F5F2EB]/[0.06] text-[#F5F2EB]/80">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium tracking-wider text-[#F5F2EB]/45 uppercase">
                      Showroom Hours
                    </span>
                    <p className="text-sm font-semibold text-[#F5F2EB]">
                      Daily • 9:00 AM – 10:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-surface rounded-3xl p-7 sm:p-9 lg:col-span-7">
            <h3 className="font-display text-2xl font-bold tracking-tight text-[#F5F2EB]">
              Send an Inquiry
            </h3>
            <p className="mt-1.5 text-sm text-[#F5F2EB]/55">
              Every message is saved directly to our customer care log.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-[#F5F2EB]/65"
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
                    className="w-full rounded-xl border border-[#F5F2EB]/14 bg-[#F5F2EB]/[0.04] px-4 py-3 text-sm text-[#F5F2EB] placeholder-[#F5F2EB]/30 backdrop-blur-md transition-colors focus:border-[#D4A853] focus:bg-[#F5F2EB]/[0.06] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#F5F2EB]/65"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#D4A853]" />
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#F5F2EB]/14 bg-[#F5F2EB]/[0.04] px-4 py-3 text-sm text-[#F5F2EB] placeholder-[#F5F2EB]/30 backdrop-blur-md transition-colors focus:border-[#D4A853] focus:bg-[#F5F2EB]/[0.06] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#F5F2EB]/65"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-[#D4A853]" />
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your order or inquiry..."
                  className="w-full resize-none rounded-xl border border-[#F5F2EB]/14 bg-[#F5F2EB]/[0.04] px-4 py-3 text-sm text-[#F5F2EB] placeholder-[#F5F2EB]/30 backdrop-blur-md transition-colors focus:border-[#D4A853] focus:bg-[#F5F2EB]/[0.06] focus:outline-none"
                />
              </div>

              {status && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-medium ${
                    status.type === "success"
                      ? "border-[#D4A853]/45 bg-[#D4A853]/12 text-[#D4A853]"
                      : "border-[#F5F2EB]/25 bg-[#F5F2EB]/10 text-[#F5F2EB]"
                  }`}
                >
                  {status.type === "success" && (
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                  )}
                  <span>{status.text}</span>
                </motion.div>
              )}

              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ scale: submitting ? 1 : 1.015 }}
                whileTap={{ scale: submitting ? 1 : 0.98 }}
                className="font-display inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F2EB] px-8 py-3.5 text-xs font-bold tracking-[0.14em] text-[#0B0B0C] uppercase transition-colors hover:bg-[#D4A853] disabled:opacity-60"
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
