import { ArrowLeft, Globe, Image, ZoomIn } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { GalleryImage } from "../backend.d";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useActor } from "../hooks/useActor";

export default function GalleryPage() {
  const { actor } = useActor();
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null);

  useEffect(() => {
    if (!actor) return;
    actor
      .getAllGalleryImages()
      .then((imgs) => setImages(imgs))
      .catch(() => setImages([]))
      .finally(() => setLoading(false));
  }, [actor]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Hero Banner */}
      <section
        className="py-14 px-4 text-center"
        style={{
          background: "linear-gradient(135deg, #0f2d5e 0%, #1E5AA8 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto">
          <div
            className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full mb-4"
            style={{ background: "#C49A2C", color: "#fff" }}
          >
            <Globe className="w-3.5 h-3.5" />
            Global Business Portal
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Our Gallery
          </h1>
          <p className="text-blue-200 text-base max-w-xl mx-auto">
            Explore our visual showcase of global business activities,
            partnerships, and milestones.
          </p>
        </div>
      </section>

      {/* Gallery Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div
            className="flex items-center justify-center py-24"
            data-ocid="gallery.loading_state"
          >
            <div
              className="animate-spin rounded-full h-12 w-12 border-b-2"
              style={{ borderColor: "#1E5AA8" }}
            />
          </div>
        ) : images.length === 0 ? (
          <div
            className="text-center py-24 bg-white rounded-2xl border-2 border-dashed border-gray-200"
            data-ocid="gallery.empty_state"
          >
            <Image className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Gallery is empty
            </h3>
            <p className="text-gray-500 text-sm mb-6 max-w-sm mx-auto">
              Images will appear here once uploaded through the admin panel.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
              style={{ color: "#1E5AA8" }}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-lg font-bold text-gray-800">
                {images.length} {images.length === 1 ? "Image" : "Images"}
              </h2>
            </div>
            <div
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
              data-ocid="gallery.image_grid"
            >
              {images.map((img, idx) => (
                <button
                  key={img.id}
                  type="button"
                  className="group relative bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2"
                  style={
                    { "--tw-ring-color": "#1E5AA8" } as React.CSSProperties
                  }
                  onClick={() => setLightbox(img)}
                  data-ocid={`gallery.image_${idx + 1}`}
                  aria-label={`View image: ${img.fileName}`}
                >
                  <div className="aspect-square overflow-hidden bg-gray-100">
                    <img
                      src={img.blob.getDirectURL()}
                      alt={img.fileName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
                      loading="lazy"
                    />
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                      <ZoomIn
                        className="w-5 h-5"
                        style={{ color: "#1E5AA8" }}
                      />
                    </div>
                  </div>
                  <div className="p-2.5">
                    <p
                      className="text-xs text-gray-600 truncate font-medium"
                      title={img.fileName}
                    >
                      {img.fileName}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {new Date(
                        Number(img.uploadedAt / BigInt(1_000_000)),
                      ).toLocaleDateString()}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </main>

      {/* Lightbox */}
      {lightbox && (
        <dialog
          open
          className="fixed inset-0 z-50 flex items-center justify-center p-4 w-full h-full max-w-none max-h-none border-0 m-0"
          style={{ background: "rgba(0,0,0,0.85)" }}
          data-ocid="gallery.lightbox"
          aria-modal="true"
          onKeyDown={(e) => {
            if (e.key === "Escape") setLightbox(null);
          }}
        >
          <button
            type="button"
            className="absolute top-4 right-4 text-white hover:text-gray-300 text-3xl leading-none font-light focus:outline-none"
            onClick={() => setLightbox(null)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setLightbox(null);
            }}
            aria-label="Close lightbox"
          >
            ×
          </button>
          <div className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center">
            <img
              src={lightbox.blob.getDirectURL()}
              alt={lightbox.fileName}
              className="max-h-[75vh] max-w-full object-contain rounded-xl shadow-2xl"
            />
            <p className="text-white text-sm mt-3 opacity-80">
              {lightbox.fileName}
            </p>
          </div>
        </dialog>
      )}

      <Footer />
    </div>
  );
}
