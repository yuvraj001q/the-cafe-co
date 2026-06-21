import { db } from "@/lib/db";
import { Plus } from "lucide-react";

async function getGalleryImages() {
  return db.galleryImage.findMany({
    orderBy: { sortOrder: "asc" },
  });
}

export default async function GalleryManagementPage() {
  const images = await getGalleryImages();

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-coffee-700">
          Gallery Management
        </h1>
        <button className="btn-primary text-sm py-2.5 px-4 self-start">
          <Plus className="w-4 h-4 mr-2" />
          Add Image
        </button>
      </div>

      {images.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-md border border-cream-200 p-12 text-center">
          <p className="text-coffee-400 font-body text-lg">
            No gallery images yet. Add your first image!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image) => (
            <div
              key={image.id}
              className="bg-white rounded-xl overflow-hidden shadow-md border border-cream-200"
            >
              <div className="aspect-square bg-cream-100">
                <img
                  src={image.imageUrl}
                  alt={image.altText || image.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3">
                <p className="font-body font-semibold text-coffee-700 text-sm truncate">
                  {image.title}
                </p>
                <p className="text-xs text-coffee-400 font-body">{image.category}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
