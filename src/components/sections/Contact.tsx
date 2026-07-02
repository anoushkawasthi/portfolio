"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Link, Mail, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/data/config";

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

type FormStatus = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (status !== "idle") setStatus("idle");
  };

  const sendEmail = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY
      );

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="section-container">
        <SectionHeader
          index="05"
          kicker="Say hi"
          title="Let's work together"
          description="Currently SDE Intern at BharatRohan. Open to interesting projects, collaborations, or just saying hi — my inbox is open."
        />

        {siteConfig.available && (
          <Reveal>
            <div
              className="mb-10 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm"
              style={{
                borderColor: "var(--border-color)",
                background: "var(--bg-secondary)",
              }}
            >
              <span className="h-2 w-2 rounded-full bg-green-500 pulse-dot" />
              <span style={{ color: "var(--text-primary)" }}>
                Open for internships · {siteConfig.internshipSeason}
              </span>
            </div>
          </Reveal>
        )}

        <div className="grid gap-12 lg:grid-cols-2">
          <form onSubmit={sendEmail} className="space-y-4">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={status === "loading"}
                className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition-colors focus:border-[var(--text-accent)] disabled:opacity-60"
                style={{
                  background: "var(--bg-secondary)",
                  borderColor: "var(--border-color)",
                  color: "var(--text-primary)",
                }}
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                Your email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={status === "loading"}
                className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition-colors focus:border-[var(--text-accent)] disabled:opacity-60"
                style={{
                  background: "var(--bg-secondary)",
                  borderColor: "var(--border-color)",
                  color: "var(--text-primary)",
                }}
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                disabled={status === "loading"}
                placeholder="What are you working on? What made you reach out?"
                className="w-full resize-none rounded-lg border px-4 py-2.5 text-sm outline-none transition-colors focus:border-[var(--text-accent)] disabled:opacity-60"
                style={{
                  background: "var(--bg-secondary)",
                  borderColor: "var(--border-color)",
                  color: "var(--text-primary)",
                }}
              />
            </div>
            <button
              type="submit"
              disabled={status === "loading"}
              className="btn-primary w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "loading" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Mail className="h-4 w-4" />
              )}
              {status === "loading" ? "Sending..." : "Send message"}
            </button>

            <AnimatePresence>
              {status === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 text-sm text-green-500"
                >
                  <CheckCircle className="h-4 w-4 shrink-0" />
                  Message sent successfully! I&apos;ll get back to you soon.
                </motion.p>
              )}
              {status === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-2 text-sm text-red-400"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Failed to send message. Please try again or email me directly at{" "}
                    <a href={siteConfig.socials.email} className="underline">
                      {siteConfig.email}
                    </a>
                    .
                  </span>
                </motion.p>
              )}
            </AnimatePresence>
          </form>

          <div className="flex flex-col justify-center gap-6">
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl border p-5 transition-all hover:-translate-y-1 hover:shadow-[0_0_20px_var(--text-accent)]"
              style={{
                borderColor: "var(--border-color)",
                background: "var(--bg-secondary)",
              }}
            >
              <Code2 className="h-8 w-8" style={{ color: "var(--text-accent)" }} />
              <div>
                <p className="font-mono font-bold" style={{ color: "var(--text-primary)" }}>GitHub</p>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>See my code</p>
              </div>
            </a>
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl border p-5 transition-all hover:-translate-y-1 hover:shadow-[0_0_20px_var(--text-accent)]"
              style={{
                borderColor: "var(--border-color)",
                background: "var(--bg-secondary)",
              }}
            >
              <Link className="h-8 w-8" style={{ color: "var(--text-accent)" }} />
              <div>
                <p className="font-mono font-bold" style={{ color: "var(--text-primary)" }}>LinkedIn</p>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Connect professionally</p>
              </div>
            </a>
            <a
              href={siteConfig.socials.email}
              className="group flex items-center gap-4 rounded-xl border p-5 transition-all hover:-translate-y-1 hover:shadow-[0_0_20px_var(--text-accent)]"
              style={{
                borderColor: "var(--border-color)",
                background: "var(--bg-secondary)",
              }}
            >
              <Mail className="h-8 w-8" style={{ color: "var(--text-accent)" }} />
              <div>
                <p className="font-mono font-bold" style={{ color: "var(--text-primary)" }}>Email</p>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{siteConfig.email}</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
