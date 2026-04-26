"use client";

import { Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { owner } from "@/data/portfolio";

type FormStatus = {
  type: "idle" | "error" | "success";
  message: string;
};

const isValidEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>({
    type: "idle",
    message: ""
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus({
        type: "error",
        message: "Complete all fields before sending."
      });
      return;
    }

    if (!isValidEmail(email)) {
      setStatus({
        type: "error",
        message: "Enter a valid email address."
      });
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    setStatus({
      type: "success",
      message: "Opening your email client."
    });

    window.location.href = `mailto:${owner.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <label>
        <span>Name</span>
        <input name="name" type="text" autoComplete="name" placeholder="Your name" />
      </label>

      <label>
        <span>Email</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@domain.com"
        />
      </label>

      <label>
        <span>Message</span>
        <textarea name="message" rows={5} placeholder="Tell me about the system." />
      </label>

      <button className="premium-button group w-full justify-center" type="submit">
        <Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        Send Signal
      </button>

      <p
        className={`min-h-5 text-sm ${
          status.type === "error" ? "text-white" : "text-white/55"
        }`}
        aria-live="polite"
      >
        {status.message}
      </p>
    </form>
  );
}
