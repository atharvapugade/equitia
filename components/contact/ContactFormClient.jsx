"use client";

import { useState } from "react";
import { AlertCircle, Info, Mail, Send } from "lucide-react";
import { BRAND } from "@/data/brand";

export default function ContactFormClient() {
  const [form, setForm] = useState({ name: "", email: "", topic: "Product Guidance", message: "" });
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({
        type: "error",
        message: "Please complete your name, email address, and message before sending.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setStatus({
      type: "info",
      message: `Your message is ready. Because this storefront is not connected to a live form server yet, please use the "Open in Email App" button below to send directly to ${BRAND.contact.email}.`,
    });
  };

  const mailtoHref = `mailto:${BRAND.contact.email}?subject=${encodeURIComponent(
    `[Equitia Inquiry] ${form.topic} — ${form.name || "Customer"}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-hairline rounded-sm p-6 sm:p-8 space-y-5"
    >
      <div>
        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
          Have a Query? Please Ask
        </h2>
        <p className="text-sm text-ink-secondary mt-1">
          Send us a message and our care team will respond as soon as possible.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-xs font-medium text-ink">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className="w-full h-11 px-3.5 bg-ivory border border-hairline rounded-sm text-sm text-ink focus:outline-none focus:border-olive"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-xs font-medium text-ink">
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full h-11 px-3.5 bg-ivory border border-hairline rounded-sm text-sm text-ink focus:outline-none focus:border-olive"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-topic" className="block text-xs font-medium text-ink">
          Topic
        </label>
        <select
          id="contact-topic"
          value={form.topic}
          onChange={(e) => setForm({ ...form, topic: e.target.value })}
          className="w-full h-11 px-3.5 bg-ivory border border-hairline rounded-sm text-sm text-ink focus:outline-none focus:border-olive"
        >
          <option value="Product Guidance">Product Guidance</option>
          <option value="Order & Shipping">Order &amp; Shipping</option>
          <option value="Return or Exchange">Return or Exchange</option>
          <option value="General Enquiry">General Enquiry</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-xs font-medium text-ink">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us how we can help..."
          className="w-full p-3.5 bg-ivory border border-hairline rounded-sm text-sm text-ink focus:outline-none focus:border-olive resize-y"
        />
      </div>

      {status && (
        <div
          role="status"
          className={`p-3.5 rounded-sm border text-xs flex items-start gap-2.5 ${
            status.type === "error"
              ? "bg-red-50/70 border-red-200 text-red-900"
              : "bg-sage/60 border-hairline text-ink"
          }`}
        >
          {status.type === "error" ? (
            <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
          ) : (
            <Info className="w-4 h-4 text-olive shrink-0 mt-0.5" />
          )}
          <p className="leading-relaxed">{status.message}</p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-3 bg-olive text-ivory text-sm font-medium rounded-sm hover:bg-olive-hover transition-colors"
        >
          <Send className="w-4 h-4" />
          Prepare Message
        </button>

        <a
          href={mailtoHref}
          className="inline-flex items-center gap-2 px-5 py-3 bg-ivory border border-hairline text-sm font-medium text-ink rounded-sm hover:border-olive transition-colors"
        >
          <Mail className="w-4 h-4 text-olive" />
          Open in Email App
        </a>
      </div>
    </form>
  );
}
