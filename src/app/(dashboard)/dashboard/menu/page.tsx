import { db } from "@/lib/db";
import Link from "next/link";
import { Plus } from "lucide-react";

async function getMenuItems() {
  return db.menuItem.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });
}

export default async function MenuManagementPage() {
  const items = await getMenuItems();

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-coffee-700">
          Menu Management
        </h1>
        <Link
          href="/dashboard/menu/new"
          className="btn-primary text-sm py-2.5 px-4"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Item
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-md border border-cream-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-cream-100 border-b border-cream-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-body font-semibold text-coffee-700">
                  Item
                </th>
                <th className="px-6 py-4 text-left text-sm font-body font-semibold text-coffee-700">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-sm font-body font-semibold text-coffee-700">
                  Price
                </th>
                <th className="px-6 py-4 text-left text-sm font-body font-semibold text-coffee-700">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-body font-semibold text-coffee-700">
                  Featured
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-cream-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-body font-semibold text-coffee-700">{item.name}</p>
                    <p className="text-sm text-coffee-400 font-body max-w-[300px] truncate">
                      {item.description}
                    </p>
                  </td>
                  <td className="px-6 py-4 font-body text-coffee-700">
                    {item.category.name}
                  </td>
                  <td className="px-6 py-4 font-body font-semibold text-coffee-700">
                    ₹{Number(item.price).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-body font-semibold ${
                      item.isAvailable
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}>
                      {item.isAvailable ? "Available" : "Unavailable"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {item.isFeatured ? (
                      <span className="px-3 py-1 rounded-full text-xs font-body font-semibold bg-amber-100 text-amber-700">
                        Featured
                      </span>
                    ) : (
                      <span className="text-sm text-coffee-400 font-body">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
