import { Edit, Eye, MapPin, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import type { Opportunity } from "../backend.d";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { Button } from "../components/ui/button";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function ProviderDashboard() {
  const { actor } = useActor();
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const [opportunities, setOpportunities] = useState<
    Array<Opportunity & { id: bigint }>
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!actor || !identity) {
      setLoading(false);
      return;
    }
    const principal = identity.getPrincipal();
    actor
      .getAllOpportunitiesByProvider(principal)
      .then((opps) => {
        setOpportunities(opps.map((o, i) => ({ ...o, id: BigInt(i) })));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [actor, identity]);

  const handleDelete = async (id: bigint) => {
    if (!actor) return;
    try {
      await actor.deleteOpportunity(id);
      setOpportunities((prev) => prev.filter((o) => o.id !== id));
      toast.success("Opportunity deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  if (!identity || identity.getPrincipal().isAnonymous()) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex flex-col items-center justify-center py-32 gap-4">
          <p className="text-gray-500">
            Please login to access the Provider Dashboard
          </p>
          <Button
            onClick={() => navigate("/login")}
            className="bg-[#1E5AA8] text-white"
          >
            Login
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Provider Dashboard
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Manage your business opportunity listings
            </p>
          </div>
          <Button
            onClick={() => navigate("/dashboard/provider/opportunity/new")}
            className="bg-[#1E5AA8] hover:bg-[#1a4f9a] text-white"
          >
            <Plus className="w-4 h-4 mr-2" /> Post New Opportunity
          </Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#1E5AA8]" />
          </div>
        ) : opportunities.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
            <svg
              className="w-12 h-12 mx-auto text-gray-300 mb-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <title>No opportunities</title>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"
              />
            </svg>
            <p className="text-gray-500">No opportunities posted yet</p>
            <Button
              onClick={() => navigate("/dashboard/provider/opportunity/new")}
              className="mt-4 bg-[#1E5AA8] text-white"
            >
              Post Your First Opportunity
            </Button>
          </div>
        ) : (
          <div className="grid gap-4">
            {opportunities.map((opp) => (
              <div
                key={String(opp.id)}
                className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-gray-900">{opp.title}</h3>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${opp.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}
                    >
                      {opp.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {opp.country}
                    </span>
                    <span>{opp.industry}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate(`/opportunities/${opp.id}`)}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      navigate(`/dashboard/provider/opportunity/edit/${opp.id}`)
                    }
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(opp.id)}
                    className="text-red-500 border-red-200 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
