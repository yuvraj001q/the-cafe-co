"use client";

import { useState, useEffect } from "react";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/utils";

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
  const [lastBooking, setLastBooking] = useState<Record<string, string>>({});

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
      setLastBooking({
        name: data.name as string,
        phone: data.phone as string,
        email: data.email as string,
        partySize: data.partySize as string,
        date: data.date as string,
        time: data.time as string,
        specialNotes: (data.specialNotes as string) || "",
      });
      (e.target as HTMLFormElement).reset();
      setSelectedDate("");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.contact.whatsapp}?text=${encodeURIComponent(
    `🚨 New Booking Request!\n\nName: ${lastBooking.name || "N/A"}\nPhone: ${lastBooking.phone || "N/A"}\nEmail: ${lastBooking.email || "N/A"}\nParty Size: ${lastBooking.partySize || "N/A"}\nDate: ${lastBooking.date || "N/A"}\nTime: ${lastBooking.time || "N/A"}\nNotes: ${lastBooking.specialNotes || "None"}\n\nLog into the dashboard to confirm.`
  )}`;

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
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-green-500 text-white font-body font-semibold hover:bg-green-600 transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Notify Owner on WhatsApp
          </a>
          <button
            onClick={() => setSuccess(false)}
            className="btn-primary"
          >
            Book Another
          </button>
        </div>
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
