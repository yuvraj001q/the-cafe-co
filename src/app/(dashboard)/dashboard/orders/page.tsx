import { db } from "@/lib/db";

async function getOrders() {
  return db.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });
}

export default async function OrdersPage() {
  const orders = await getOrders();

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-heading font-bold text-coffee-700 mb-8">
        Orders
      </h1>

      <div className="bg-white rounded-2xl shadow-md border border-cream-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-cream-100 border-b border-cream-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-body font-semibold text-coffee-700">
                  Order #
                </th>
                <th className="px-6 py-4 text-left text-sm font-body font-semibold text-coffee-700">
                  Type
                </th>
                <th className="px-6 py-4 text-left text-sm font-body font-semibold text-coffee-700">
                  Items
                </th>
                <th className="px-6 py-4 text-left text-sm font-body font-semibold text-coffee-700">
                  Total
                </th>
                <th className="px-6 py-4 text-left text-sm font-body font-semibold text-coffee-700">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-body font-semibold text-coffee-700">
                  Payment
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-coffee-400 font-body">
                    No orders yet.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-cream-50 transition-colors">
                    <td className="px-6 py-4 font-body font-semibold text-coffee-700">
                      #{order.orderNumber}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-body font-semibold ${
                        order.type === "DINE_IN"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-amber-100 text-amber-700"
                      }`}>
                        {order.type === "DINE_IN" ? "Dine In" : "Pickup"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-coffee-400 font-body">
                      {order.items.length} items
                    </td>
                    <td className="px-6 py-4 font-body font-semibold text-coffee-700">
                      ₹{Number(order.total).toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-body font-semibold ${
                        order.status === "COMPLETED"
                          ? "bg-green-100 text-green-700"
                          : order.status === "PREPARING"
                          ? "bg-amber-100 text-amber-700"
                          : order.status === "READY"
                          ? "bg-blue-100 text-blue-700"
                          : order.status === "CANCELLED"
                          ? "bg-red-100 text-red-700"
                          : "bg-gray-100 text-gray-700"
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-body font-semibold ${
                        order.paymentStatus === "PAID"
                          ? "bg-green-100 text-green-700"
                          : "bg-amber-100 text-amber-700"
                      }`}>
                        {order.paymentStatus}
                      </span>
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
