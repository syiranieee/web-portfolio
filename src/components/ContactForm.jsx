import React, { useState } from "react";

const TO_EMAIL = "syirahali18@gmail.com";
const MAX_LENGTH = 1000;

const TOPICS = [
  { id: "internship", label: "Internship", subject: "Internship opportunity" },
  { id: "project", label: "Project", subject: "Project inquiry" },
  { id: "hi", label: "Just saying hi", subject: "Hello from your portfolio" },
];

// Builds the mailto: link that opens the visitor's own email app.
export const buildMailto = ({ topic, name, email, message }) => {
  const cleanName = name.trim();
  const lines = [message.trim(), "", `From: ${cleanName}`];
  if (email.trim()) lines.push(`Reply to: ${email.trim()}`);

  const subject = `${topic.subject} - ${cleanName}`;
  return `mailto:${TO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    lines.join("\n")
  )}`;
};

const inputClass =
  "w-full rounded-lg border border-rose-300 bg-white px-3 py-2 text-sm text-stone-800 " +
  "placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-rose-400";

const ContactForm = () => {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    window.location.href = buildMailto({ topic, name, email, message });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" style={{ fontFamily: "satoshi-medium" }}>
      <p
        className="text-xs uppercase tracking-[0.2em] text-rose-600"
        style={{ fontFamily: "satoshi-bold" }}
      >
        Write a message
      </p>

      {/* Topic */}
      <div role="radiogroup" aria-label="Message topic" className="flex flex-wrap gap-2">
        {TOPICS.map((t) => {
          const active = t.id === topic.id;
          return (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setTopic(t)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                active
                  ? "border-stone-800 bg-stone-800 text-white"
                  : "border-stone-800 bg-white text-stone-800 hover:bg-rose-100"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Name */}
      <div>
        <label htmlFor="contact-name" className="block text-sm text-stone-800 mb-1">
          Your name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          maxLength={80}
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="contact-email" className="block text-sm text-stone-800 mb-1">
          Your email <span className="text-rose-600">(optional)</span>
        </label>
        <input
          id="contact-email"
          type="email"
          maxLength={120}
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
        />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-sm text-stone-800 mb-1">
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          maxLength={MAX_LENGTH}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputClass} resize-y`}
        />
        <p className="mt-1 text-right text-xs text-zinc-500" aria-live="polite">
          {message.length} / {MAX_LENGTH}
        </p>
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-stone-800 py-3 text-white transition-colors hover:bg-stone-700 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:ring-offset-2"
        style={{ fontFamily: "satoshi-bold" }}
      >
        Open in my email app →
      </button>

      <p className="text-xs text-zinc-600">
        Nothing is sent from this page: it opens your own email app with the message filled in.
      </p>
    </form>
  );
};

export default ContactForm;
