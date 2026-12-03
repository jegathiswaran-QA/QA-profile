"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { AWARD, BASE_PATH, PROFILE } from "@/data/portfolio";

function useEscapeClose(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
}

interface HireModalProps {
  open: boolean;
  onClose: () => void;
}

export function HireModal({ open, onClose }: HireModalProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [note, setNote] = useState<{ text: string; isError?: boolean } | null>(
    null,
  );

  useEscapeClose(open, onClose);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 250);
    return () => clearTimeout(t);
  }, [open]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<
      string,
      string
    >;
    setSubmitting(true);
    setNote(null);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...data,
          _subject: `Hiring enquiry from ${data.name ?? ""}`,
          _replyto: data.email ?? "",
          _template: "table",
          _captcha: "false",
        }),
      });
      const json = await res.json();
      if (!res.ok || json.success === "false") {
        throw new Error(json.message || "failed");
      }
      setNote({ text: "✅ Message sent! I'll get back to you soon." });
      form.reset();
      setTimeout(onClose, 2500);
    } catch {
      setNote({
        text: `Could not send right now. Please email ${PROFILE.email} directly.`,
        isError: true,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={`modal${open ? " open" : ""}`}
      id="hire"
      aria-hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="hireTitle"
      >
        <button
          className="modal-x"
          type="button"
          aria-label="Close"
          onClick={onClose}
        >
          &times;
        </button>
        <h3 id="hireTitle">Hire me</h3>
        <p className="modal-sub">
          Share the role details and I&apos;ll get back to you soon.
        </p>
        <form id="hireForm" onSubmit={handleSubmit}>
          <div className="f2">
            <label>
              Your name
              <input
                ref={inputRef}
                name="name"
                required
                placeholder="John Doe"
              />
            </label>
            <label>
              Company
              <input name="company" placeholder="Company name" />
            </label>
          </div>
          <div className="f2">
            <label>
              Email
              <input
                type="email"
                name="email"
                required
                placeholder="you@company.com"
              />
            </label>
            <label>
              Phone
              <input type="tel" name="phone" placeholder="+91 ..." />
            </label>
          </div>
          <label>
            Job role / type
            <select name="role" defaultValue="Full-time">
              <option>Full-time</option>
              <option>Contract</option>
              <option>Freelance</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows={4}
              required
              placeholder="Tell me about the opportunity..."
            />
          </label>
          <button className="btn" type="submit" disabled={submitting}>
            {submitting ? "Sending..." : "Send message"}
          </button>
          <p
            className="form-note"
            id="formNote"
            style={note?.isError ? { color: "#ff6b6b" } : undefined}
          >
            {note?.text ?? ""}
          </p>
        </form>
      </div>
    </div>
  );
}

interface CertModalProps {
  open: boolean;
  onClose: () => void;
}

export function CertModal({ open, onClose }: CertModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEscapeClose(open, onClose);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => closeBtnRef.current?.focus(), 250);
    return () => clearTimeout(t);
  }, [open]);

  return (
    <div
      className={`modal cert-modal${open ? " open" : ""}`}
      id="certModal"
      aria-hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-box cert-box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="certTitle"
      >
        <button
          ref={closeBtnRef}
          className="modal-x"
          type="button"
          aria-label="Close certificate preview"
          onClick={onClose}
        >
          &times;
        </button>
        <div className="cert-head">
          <span className="cert-tag">{AWARD.modalTag}</span>
          <h3 id="certTitle">{AWARD.modalTitle}</h3>
          <p className="modal-sub">{AWARD.modalSubtitle}</p>
        </div>
        <div className="cert-stage">
          <img
            src={`${BASE_PATH}/award-certificate.jpg`}
            width={1024}
            height={733}
            alt="Certificate of Appreciation awarded to Jegathiswaran U by Webnox Technologies Pvt Ltd"
          />
        </div>
      </div>
    </div>
  );
}
