"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function ReservationActions({
  id,
  status,
}: {
  id: string;
  status: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const updateStatus = async (newStatus: string) => {
    setLoading(true);
    await fetch("/api/reservations", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: newStatus }),
    });
    router.refresh();
    setLoading(false);
  };

  if (status === "CANCELLED" || status === "COMPLETED") {
    return (
      <span className="text-sm text-coffee-400 font-body">No actions</span>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {status === "PENDING" && (
        <button
          onClick={() => updateStatus("CONFIRMED")}
          disabled={loading}
          className="px-3 py-1.5 bg-green-500 text-white text-xs font-body font-semibold rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50"
        >
          Confirm
        </button>
      )}
      {status === "CONFIRMED" && (
        <button
          onClick={() => updateStatus("COMPLETED")}
          disabled={loading}
          className="px-3 py-1.5 bg-blue-500 text-white text-xs font-body font-semibold rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50"
        >
          Complete
        </button>
      )}
      <button
        onClick={() => updateStatus("CANCELLED")}
        disabled={loading}
        className="px-3 py-1.5 bg-red-500 text-white text-xs font-body font-semibold rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50"
      >
        Cancel
      </button>
    </div>
  );
}
