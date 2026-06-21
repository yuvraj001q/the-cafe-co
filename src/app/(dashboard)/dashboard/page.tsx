import { db } from "@/lib/db";
import { Calendar, ShoppingBag, Users, TrendingUp } from "lucide-react";

async function getStats() {
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const endOfDay = new Date(startOfDay.getTime() + 86400000);

  const [reservations, orders, users, todayReservations] = await Promise.all([
    db.reservation.count(),
    db.order.count(),
    db.user.count(),
    db.reservation.count({
      where: {
        date: { gte: startOfDay, lt: endOfDay },
      },
    }),
  ]);

  const totalRevenue = await db.order.aggregate({
    _sum: { total: true },
    where: { paymentStatus: "PAID" },
  });

  return {
    reservations,
    orders,
    users,
    todayReservations,
    revenue: Number(totalRevenue._sum.total || 0),
  };
}

export default async function DashboardPage() {
  const stats = await getStats();

  const cards = [
    {
      label: "Total Reservations",
      value: stats.reservations,
      icon: Calendar,
      color: "bg-amber-50 text-amber-500",
    },
    {
      label: "Today's Reservations",
      value: stats.todayReservations,
      icon: Calendar,
      color: "bg-green-50 text-green-500",
    },
    {
      label: "Total Orders",
      value: stats.orders,
      icon: ShoppingBag,
      color: "bg-blue-50 text-blue-500",
    },
    {
      label: "Total Users",
      value: stats.users,
      icon: Users,
      color: "bg-purple-50 text-purple-500",
    },
    {
      label: "Revenue",
      value: `₹${stats.revenue.toLocaleString()}`,
      icon: TrendingUp,
      color: "bg-terracotta-50 text-terracotta-500",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-heading font-bold text-coffee-700 mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-2xl p-6 shadow-md border border-cream-200"
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl ${card.color} flex items-center justify-center`}>
                <card.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-coffee-400 font-body">{card.label}</p>
                <p className="text-2xl font-heading font-bold text-coffee-700">
                  {card.value}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white rounded-2xl p-6 shadow-md border border-cream-200">
        <h2 className="text-xl font-heading font-bold text-coffee-700 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href="/dashboard/reservations"
            className="p-4 rounded-xl bg-amber-50 border border-amber-100 hover:bg-amber-100 transition-colors text-center"
          >
            <Calendar className="w-8 h-8 text-amber-500 mx-auto mb-2" />
            <p className="font-body font-semibold text-coffee-700">Manage Reservations</p>
          </a>
          <a
            href="/dashboard/orders"
            className="p-4 rounded-xl bg-blue-50 border border-blue-100 hover:bg-blue-100 transition-colors text-center"
          >
            <ShoppingBag className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <p className="font-body font-semibold text-coffee-700">Manage Orders</p>
          </a>
          <a
            href="/dashboard/menu"
            className="p-4 rounded-xl bg-green-50 border border-green-100 hover:bg-green-100 transition-colors text-center"
          >
            <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <p className="font-body font-semibold text-coffee-700">Manage Menu</p>
          </a>
        </div>
      </div>
    </div>
  );
}
