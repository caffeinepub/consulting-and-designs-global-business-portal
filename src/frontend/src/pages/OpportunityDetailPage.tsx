import { ArrowLeft, Building2, Globe, Mail, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Opportunity } from "../backend.d";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { useActor } from "../hooks/useActor";

export default function OpportunityDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { actor } = useActor();
  const [opportunity, setOpportunity] = useState<
    (Opportunity & { id: bigint }) | null
  >(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!actor || !id) {
      setLoading(false);
      return;
    }
    actor
      .getAllActiveOpportunities()
      .then((opps) => {
        const numId = Number(id);
        const found = opps[numId];
        if (found) setOpportunity({ ...found, id: BigInt(numId) });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [actor, id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex justify-center py-32">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#1E5AA8]" />
        </div>
      </div>
    );
  }

  if (!opportunity) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="text-center py-32">
          <p className="text-gray-500">Opportunity not found.</p>
          <Button onClick={() => navigate("/opportunities")} className="mt-4">
            Back to Opportunities
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Button
          variant="ghost"
          onClick={() => navigate("/opportunities")}
          className="mb-6 text-[#1E5AA8]"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Opportunities
        </Button>
        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {opportunity.title}
              </h1>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-[#1E5AA8] text-white">
                  {opportunity.industry}
                </Badge>
                <Badge variant="outline">{opportunity.opportunityType}</Badge>
              </div>
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 mb-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              {opportunity.country}
            </div>
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              {opportunity.opportunityType}
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              {opportunity.status}
            </div>
          </div>
          <div className="mb-6">
            <h2 className="font-semibold text-gray-800 mb-2">Description</h2>
            <p className="text-gray-600 leading-relaxed">
              {opportunity.description}
            </p>
          </div>
          <div className="mb-6">
            <h2 className="font-semibold text-gray-800 mb-2">
              Investment Range
            </h2>
            <p className="text-gray-600">
              ${Number(opportunity.investmentRangeMin).toLocaleString()} – $
              {Number(opportunity.investmentRangeMax).toLocaleString()}
            </p>
          </div>
          <div className="border-t pt-6">
            <h2 className="font-semibold text-gray-800 mb-3">Contact</h2>
            <a
              href={`mailto:${opportunity.contactEmail}`}
              className="inline-flex items-center gap-2 text-[#1E5AA8] hover:underline"
            >
              <Mail className="w-4 h-4" />
              {opportunity.contactEmail}
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
