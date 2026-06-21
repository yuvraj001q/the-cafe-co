import { db } from "@/lib/db";
import { ReservationActions } from "@/components/admin/ReservationActions";

async function getReservations() {
  return db.reservation.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export default async function ReservationsPage() {
  const reservations = await getReservations();

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-heading font-bold text-coffee-700 mb-8">
        Reservations
      </h1>

      <div className="bg-white rounded-2xl shadow-md border border-cream-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-cream-100 border-b border-cream-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-body font-semibold text-coffee-700">
                  Guest
                </th>
                <th className="px-6 py-4 text-left text-sm font-body font-semibold text-coffee-700">
                  Date & Time
                </th>
                <th className="px-6 py-4 text-left text-sm font-body font-semibold text-coffee-700">
                  Party Size
                </th>
                <th className="px-6 py-4 text-left text-sm font-body font-semibold text-coffee-700">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-body font-semibold text-coffee-700">
                  Notes
                </th>
                <th className="px-6 py-4 text-left text-sm font-body font-semibold text-coffee-700">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200">
              {reservations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-coffee-400 font-body">
                    No reservations yet.
                  </td>
                </tr>
              ) : (
                reservations.map((res) => (
                  <tr key={res.id} className="hover:bg-cream-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-body font-semibold text-coffee-700">{res.name}</p>
                      <p className="text-sm text-coffee-400 font-body">{res.email}</p>
                      <p className="text-sm text-coffee-400 font-body">{res.phone}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-body text-coffee-700">
                        {new Date(res.date).toLocaleDateString("en-IN")}
                      </p>
                      <p className="text-sm text-coffee-400 font-body">{res.time}</p>
                    </td>
                    <td className="px-6 py-4 font-body text-coffee-700">
                      {res.partySize} {res.partySize === 1 ? "Person" : "People"}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-body font-semibold ${
                          res.status === "CONFIRMED"
                            ? "bg-green-100 text-green-700"
                            : res.status === "PENDING"
                            ? "bg-amber-100 text-amber-700"
                            : res.status === "COMPLETED"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {res.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-coffee-400 font-body max-w-[200px] truncate">
                      {res.specialNotes || "—"}
                    </td>
                    <td className="px-6 py-4">
                      <ReservationActions id={res.id} status={res.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
