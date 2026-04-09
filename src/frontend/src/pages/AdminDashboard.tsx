import {
  Activity,
  BarChart2,
  Briefcase,
  Image,
  LayoutDashboard,
  LogOut,
  Power,
  RefreshCw,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import type { GalleryImage, OpportunityWithId } from "../backend.d";
import { Button } from "../components/ui/button";
import { useActor } from "../hooks/useActor";

type OppWithId = OpportunityWithId;
type Tab = "overview" | "opportunities" | "gallery";

type PlatformStats = {
  totalInterests: bigint;
  totalSeekers: bigint;
  activeOpportunities: bigint;
  totalOpportunities: bigint;
};

export default function AdminDashboard() {
  const { actor } = useActor();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [stats, setStats] = useState<PlatformStats | null>(null);
  const [opportunities, setOpportunities] = useState<OppWithId[]>([]);
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [galleryLoading, setGalleryLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isAdminAuthenticated = localStorage.getItem("adminSession") === "true";

  useEffect(() => {
    if (!isAdminAuthenticated) {
      navigate("/admin/login");
      return;
    }
    if (!actor) return;

    setLoading(true);
    Promise.all([
      actor.getPublicPlatformStats(),
      actor.getPublicAllOpportunitiesWithIds(),
    ])
      .then(([s, opps]) => {
        setStats(s);
        setOpportunities(opps);
      })
      .catch(() => toast.error("Failed to load dashboard data"))
      .finally(() => setLoading(false));
  }, [actor, isAdminAuthenticated, navigate]);

  const loadGallery = () => {
    if (!actor) return;
    setGalleryLoading(true);
    actor
      .getAllGalleryImages()
      .then((imgs) => setGalleryImages(imgs))
      .catch(() => toast.error("Failed to load gallery"))
      .finally(() => setGalleryLoading(false));
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: loadGallery is stable within render
  useEffect(() => {
    if (activeTab === "gallery" && actor) {
      loadGallery();
    }
  }, [activeTab, actor]);

  const handleDeactivate = async (id: bigint) => {
    if (!actor) return;
    try {
      await actor.deactivateOpportunity(id);
      setOpportunities((prev) =>
        prev.map((o) =>
          o.id === id
            ? { ...o, opportunity: { ...o.opportunity, status: "inactive" } }
            : o,
        ),
      );
      setStats((prev) =>
        prev
          ? {
              ...prev,
              activeOpportunities: prev.activeOpportunities - BigInt(1),
            }
          : prev,
      );
      toast.success("Opportunity deactivated");
    } catch {
      toast.error("Failed to deactivate");
    }
  };

  const handleReactivate = async (id: bigint) => {
    if (!actor) return;
    try {
      await actor.reactivateOpportunity(id);
      setOpportunities((prev) =>
        prev.map((o) =>
          o.id === id
            ? { ...o, opportunity: { ...o.opportunity, status: "active" } }
            : o,
        ),
      );
      setStats((prev) =>
        prev
          ? {
              ...prev,
              activeOpportunities: prev.activeOpportunities + BigInt(1),
            }
          : prev,
      );
      toast.success("Opportunity reactivated");
    } catch {
      toast.error("Failed to reactivate");
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !actor) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    setUploading(true);
    setUploadProgress(0);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) =>
        setUploadProgress(pct),
      );
      await actor.addGalleryImage(blob, file.name);
      toast.success("Image uploaded successfully");
      loadGallery();
    } catch {
      toast.error("Upload failed. Please try again.");
    } finally {
      setUploading(false);
      setUploadProgress(0);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleDeleteImage = async (id: string) => {
    if (!actor) return;
    try {
      await actor.deleteGalleryImage(id);
      setGalleryImages((prev) => prev.filter((img) => img.id !== id));
      toast.success("Image deleted");
    } catch {
      toast.error("Failed to delete image");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminSession");
    localStorage.removeItem("adminEmail");
    navigate("/admin/login");
  };

  if (!isAdminAuthenticated) {
    return null;
  }

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    {
      id: "overview",
      label: "Overview",
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: "opportunities",
      label: "Opportunities",
      icon: <Briefcase className="w-4 h-4" />,
    },
    { id: "gallery", label: "Gallery", icon: <Image className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#f1f5fb" }}>
      {/* Header */}
      <header
        className="sticky top-0 z-40 border-b shadow-sm"
        style={{ background: "#fff", borderColor: "#dce4f0" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/assets/cd-019d5e30-ec31-76ac-a315-093618a05e52.png"
              alt="Logo"
              className="h-9 w-auto"
            />
            <div>
              <div className="text-sm font-bold" style={{ color: "#1E5AA8" }}>
                Admin Dashboard
              </div>
              <div className="text-xs" style={{ color: "#C49A2C" }}>
                Global Business Portal
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 hidden sm:block">
              {localStorage.getItem("adminEmail")}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="text-red-600 border-red-200 hover:bg-red-50 flex items-center gap-1.5"
              data-ocid="admin.logout_button"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-1 mb-8 bg-white rounded-xl p-1.5 shadow-sm border border-gray-200 w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "text-white shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
              style={activeTab === tab.id ? { background: "#1E5AA8" } : {}}
              data-ocid={`admin.tab_${tab.id}`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Platform Overview
            </h2>
            {loading ? (
              <div
                className="flex justify-center py-20"
                data-ocid="admin.loading_state"
              >
                <div
                  className="animate-spin rounded-full h-10 w-10 border-b-2"
                  style={{ borderColor: "#1E5AA8" }}
                />
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    label: "Total Opportunities",
                    value: String(stats?.totalOpportunities ?? 0),
                    icon: <Briefcase className="w-6 h-6" />,
                    accent: "#1E5AA8",
                    bg: "#e8f0fc",
                  },
                  {
                    label: "Active Listings",
                    value: String(stats?.activeOpportunities ?? 0),
                    icon: <Activity className="w-6 h-6" />,
                    accent: "#16a34a",
                    bg: "#dcfce7",
                  },
                  {
                    label: "Total Seekers",
                    value: String(stats?.totalSeekers ?? 0),
                    icon: <Users className="w-6 h-6" />,
                    accent: "#C49A2C",
                    bg: "#fef9ec",
                  },
                  {
                    label: "Total Interests",
                    value: String(stats?.totalInterests ?? 0),
                    icon: <BarChart2 className="w-6 h-6" />,
                    accent: "#7c3aed",
                    bg: "#f3f0ff",
                  },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                      style={{ background: s.bg, color: s.accent }}
                    >
                      {s.icon}
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-1">
                      {s.value}
                    </div>
                    <div className="text-sm text-gray-500">{s.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Opportunities Tab */}
        {activeTab === "opportunities" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                All Opportunities
              </h2>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  if (!actor) return;
                  setLoading(true);
                  actor
                    .getPublicAllOpportunitiesWithIds()
                    .then((opps) => setOpportunities(opps))
                    .catch(() => toast.error("Refresh failed"))
                    .finally(() => setLoading(false));
                }}
                className="flex items-center gap-1.5"
                style={{ borderColor: "#1E5AA8", color: "#1E5AA8" }}
                data-ocid="admin.refresh_button"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Refresh
              </Button>
            </div>
            {loading ? (
              <div className="flex justify-center py-20">
                <div
                  className="animate-spin rounded-full h-10 w-10 border-b-2"
                  style={{ borderColor: "#1E5AA8" }}
                />
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                  <thead style={{ background: "#f8fafd" }}>
                    <tr className="border-b border-gray-200">
                      <th className="text-left px-5 py-3.5 text-gray-600 font-semibold">
                        Title
                      </th>
                      <th className="text-left px-5 py-3.5 text-gray-600 font-semibold hidden sm:table-cell">
                        Industry
                      </th>
                      <th className="text-left px-5 py-3.5 text-gray-600 font-semibold hidden md:table-cell">
                        Country
                      </th>
                      <th className="text-left px-5 py-3.5 text-gray-600 font-semibold">
                        Status
                      </th>
                      <th className="text-right px-5 py-3.5 text-gray-600 font-semibold">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {opportunities.length === 0 ? (
                      <tr>
                        <td
                          colSpan={5}
                          className="text-center py-16 text-gray-400"
                          data-ocid="admin.empty_state"
                        >
                          No opportunities posted yet
                        </td>
                      </tr>
                    ) : (
                      opportunities.map((opp, idx) => (
                        <tr
                          key={String(opp.id)}
                          className="hover:bg-blue-50/30 transition-colors"
                          data-ocid={`admin.item_${idx + 1}`}
                        >
                          <td className="px-5 py-3.5 font-medium text-gray-900">
                            {opp.opportunity.title}
                          </td>
                          <td className="px-5 py-3.5 text-gray-500 hidden sm:table-cell">
                            {opp.opportunity.industry}
                          </td>
                          <td className="px-5 py-3.5 text-gray-500 hidden md:table-cell">
                            {opp.opportunity.country}
                          </td>
                          <td className="px-5 py-3.5">
                            <span
                              className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                                opp.opportunity.status === "active"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-gray-100 text-gray-500"
                              }`}
                            >
                              {opp.opportunity.status}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            {opp.opportunity.status === "active" ? (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleDeactivate(opp.id)}
                                className="text-red-500 border-red-200 hover:bg-red-50 text-xs"
                                data-ocid={`admin.deactivate_${idx + 1}`}
                              >
                                <Power className="w-3 h-3 mr-1" /> Deactivate
                              </Button>
                            ) : (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleReactivate(opp.id)}
                                className="text-green-600 border-green-200 hover:bg-green-50 text-xs"
                                data-ocid={`admin.reactivate_${idx + 1}`}
                              >
                                <RefreshCw className="w-3 h-3 mr-1" />{" "}
                                Reactivate
                              </Button>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Gallery Tab */}
        {activeTab === "gallery" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Image Gallery</h2>
              <Button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="flex items-center gap-2 text-white"
                style={{ background: "#1E5AA8" }}
                data-ocid="admin.upload_button"
              >
                <Upload className="w-4 h-4" />
                {uploading ? `Uploading ${uploadProgress}%` : "Upload Image"}
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileUpload}
                data-ocid="admin.file_input"
              />
            </div>

            {/* Upload progress bar */}
            {uploading && (
              <div className="mb-6 bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                  <span>Uploading image...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${uploadProgress}%`,
                      background: "#1E5AA8",
                    }}
                  />
                </div>
              </div>
            )}

            {galleryLoading ? (
              <div
                className="flex justify-center py-20"
                data-ocid="admin.gallery_loading"
              >
                <div
                  className="animate-spin rounded-full h-10 w-10 border-b-2"
                  style={{ borderColor: "#1E5AA8" }}
                />
              </div>
            ) : galleryImages.length === 0 ? (
              <div
                className="bg-white rounded-2xl border-2 border-dashed border-gray-200 py-20 text-center"
                data-ocid="admin.gallery_empty_state"
              >
                <Image className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 font-medium">
                  No images in gallery yet
                </p>
                <p className="text-gray-400 text-sm mt-1">
                  Click "Upload Image" to add photos
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {galleryImages.map((img) => (
                  <div
                    key={img.id}
                    className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden group"
                    data-ocid={`admin.gallery_item_${img.id}`}
                  >
                    <div className="aspect-square overflow-hidden bg-gray-50">
                      <img
                        src={img.blob.getDirectURL()}
                        alt={img.fileName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-3">
                      <p
                        className="text-xs font-medium text-gray-700 truncate mb-1"
                        title={img.fileName}
                      >
                        {img.fileName}
                      </p>
                      <p className="text-xs text-gray-400 mb-2">
                        {new Date(
                          Number(img.uploadedAt / BigInt(1_000_000)),
                        ).toLocaleDateString()}
                      </p>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteImage(img.id)}
                        className="w-full text-xs text-red-500 border-red-200 hover:bg-red-50 flex items-center justify-center gap-1"
                        data-ocid={`admin.gallery_delete_${img.id}`}
                      >
                        <Trash2 className="w-3 h-3" /> Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
