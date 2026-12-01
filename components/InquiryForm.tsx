"use client";

import { useState } from "react";
import type { Inquiry } from "@/lib/types";

interface InquiryFormProps {
  roomId: string;
}

type Status = "idle" | "sending" | "sent";

// Client component that sends the inquiry to the API route:
// browser -> POST /api/rooms/[id]/inquiries -> database
export default function InquiryForm({ roomId }: InquiryFormProps) {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (message.trim().length < 10) {
      setError("Message must be at least 10 characters.");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(`/api/rooms/${roomId}/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data: Inquiry | { error: string } = await response.json();

      if (!response.ok) {
        setError("error" in data ? data.error : "Could not send your inquiry.");
        setStatus("idle");
        return;
      }
      setMessage("");
      setStatus("sent");
    } catch {
      setError("Network error. Please check your connection and try again.");
      setStatus("idle");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="rounded-lg bg-teal-50 p-4 text-teal-900">
        Your inquiry was sent! The owner will see it on their profile. You can track it on your
        profile page.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <label htmlFor="message" className="font-semibold">
        Message to the owner
      </label>
      <textarea
        id="message"
        name="message"
        rows={4}
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Hi! Is this room still available? When can I visit?"
        aria-describedby="message-error"
        aria-invalid={error ? true : undefined}
        className="input-field"
      />
      <div id="message-error" aria-live="polite">
        {error && <p className="text-sm text-red-700">{error}</p>}
      </div>
      <button type="submit" disabled={status === "sending"} className="btn-primary">
        {status === "sending" ? "Sending..." : "Send Inquiry"}
      </button>
    </form>
  );
}
