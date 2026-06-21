"use client";

import { useState, useEffect } from "react";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";

const TIME_SLOTS = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
  "8:00 PM",
  "9:00 PM",
];

export default function ReservationForm() {
  const [selectedDate, setSelectedDate] = useState("");
  const [takenSlots, setTakenSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    if (!selectedDate) {
      setTakenSlots([]);
      return;
    }

    setLoading(true);
    fetch(`/api/reservations?date=${selectedDate}`)
      .then((res) => res.json())
      .then((data) => {
        setTakenSlots(data.takenSlots || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [selectedDate]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess(false);

    const form = new FormData(e.currentTarget);
    const data = {
      name: form.get("name"),
      email: form.get("email"),
      phone: form.get("phone"),
      date: form.get("date"),
      time: form.get("time"),
      partySize: form.get("partySize"),
      specialNotes: form.get("specialNotes"),
    };

    if (!data.name || !data.email || !data.phone || !data.date || !data.time || !data.partySize) {
      setError("Please fill in all required fields.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        setError(result.error || "Failed to book reservation.");
        return;
      }

      setSuccess(true);
      (e.target as HTMLFormElement).reset();
      setSelectedDate("");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10 border border-cream-200 text-center">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-heading font-bold text-coffee-700 mb-2">
          Reservation Confirmed!
        </h2>
        <p className="text-coffee-400 font-body mb-6">
          We&apos;ll send you a confirmation email shortly.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="btn-primary"
        >
          Book Another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-lg p-6 md:p-10 border border-cream-200"
    >
      {error && (
        <div className="flex items-center gap-2 p-4 mb-6 rounded-lg bg-red-50 border border-red-200 text-red-700 font-body text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-body font-semibold text-coffee-700 mb-2">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            placeholder="Your name"
            required
            className="w-full px-4 py-3 rounded-lg border border-cream-300 font-body text-coffee-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-body font-semibold text-coffee-700 mb-2">
            Phone
          </label>
          <input
            type="tel"
            name="phone"
            placeholder="+91 XXXXX XXXXX"
            required
            className="w-full px-4 py-3 rounded-lg border border-cream-300 font-body text-coffee-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-body font-semibold text-coffee-700 mb-2">
            Email
          </label>
          <input
            type="email"
            name="email"
            placeholder="your@email.com"
            required
            className="w-full px-4 py-3 rounded-lg border border-cream-300 font-body text-coffee-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-body font-semibold text-coffee-700 mb-2">
            Party Size
          </label>
          <select
            name="partySize"
            required
            className="w-full px-4 py-3 rounded-lg border border-cream-300 font-body text-coffee-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "Person" : "People"}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-body font-semibold text-coffee-700 mb-2">
            Date
          </label>
          <input
            type="date"
            name="date"
            required
            min={today}
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-cream-300 font-body text-coffee-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-body font-semibold text-coffee-700 mb-2">
            Time
          </label>
          {loading ? (
            <div className="flex items-center gap-2 w-full px-4 py-3 rounded-lg border border-cream-300 text-coffee-400 font-body">
              <Loader2 className="w-4 h-4 animate-spin" />
              Checking availability...
            </div>
          ) : (
            <select
              name="time"
              required
              className="w-full px-4 py-3 rounded-lg border border-cream-300 font-body text-coffee-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!selectedDate}
            >
              <option value="">
                {selectedDate ? "Select a time" : "Pick a date first"}
              </option>
              {TIME_SLOTS.map((t) => {
                const isTaken = takenSlots.includes(t);
                return (
                  <option key={t} value={t} disabled={isTaken}>
                    {t} {isTaken ? "(Booked)" : ""}
                  </option>
                );
              })}
            </select>
          )}
        </div>
      </div>
      <div className="mb-6">
        <label className="block text-sm font-body font-semibold text-coffee-700 mb-2">
          Special Notes
        </label>
        <textarea
          name="specialNotes"
          rows={3}
          placeholder="Any dietary requirements, celebrations, or special requests..."
          className="w-full px-4 py-3 rounded-lg border border-cream-300 font-body text-coffee-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none"
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Booking...
          </>
        ) : (
          "Confirm Reservation"
        )}
      </button>
    </form>
  );
}
