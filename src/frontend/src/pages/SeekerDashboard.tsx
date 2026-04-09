import { ArrowRight, Star, User } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Opportunity, SeekerProfile } from "../backend.d";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import OpportunityCard from "../components/OpportunityCard";
import { Button } from "../components/ui/button";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function SeekerDashboard() {
  const { actor } = useActor();
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<SeekerProfile | null>(null);
  const [featured, setFeatured] = useState<Array<Opportunity & { id: bigint }>>(
    [],
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!actor || !identity) {
      setLoading(false);
      return;
    }
    const principal = identity.getPrincipal();
    actor
      .getSeekerProfile(principal)
      .then(setProfile)
      .catch(() => {});
    actor
      .getAllActiveOpportunities()
      .then((opps) => {
        setFeatured(opps.slice(0, 3).map((o, i) => ({ ...o, id: BigInt(i) })));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [actor, identity]);

  if (!identity || identity.getPrincipal().isAnonymous()) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex flex-col items-center justify-center py-32 gap-4">
          <p className="text-gray-500">
            Please login to access the Seeker Dashboard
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
              Seeker Dashboard
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Explore global business opportunities
            </p>
          </div>
          <Button
            onClick={() => navigate("/dashboard/seeker/profile")}
            variant="outline"
            className="border-[#C49A2C] text-[#C49A2C] hover:bg-[#C49A2C] hover:text-white"
          >
            <User className="w-4 h-4 mr-2" />{" "}
            {profile ? "Edit Profile" : "Create Profile"}
          </Button>
        </div>

        {/* Profile Card */}
        {profile && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8 flex items-start gap-4">
            <div className="w-12 h-12 bg-[#C49A2C] rounded-full flex items-center justify-center flex-shrink-0">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">{profile.companyName}</h3>
              <p className="text-sm text-gray-500">
                {profile.country} · {profile.industries}
              </p>
              {profile.bio && (
                <p className="text-sm text-gray-600 mt-2">{profile.bio}</p>
              )}
              {profile.investmentCapacity > 0n && (
                <p className="text-sm text-gray-500 mt-1">
                  Investment Capacity: $
                  {Number(profile.investmentCapacity).toLocaleString()}
                </p>
              )}
            </div>
          </div>
        )}

        {!profile && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5 mb-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Star className="w-5 h-5 text-[#C49A2C]" />
              <p className="text-sm text-yellow-800">
                Complete your seeker profile to get better opportunity matches
              </p>
            </div>
            <Button
              size="sm"
              onClick={() => navigate("/dashboard/seeker/profile")}
              className="bg-[#C49A2C] hover:bg-[#B88A2A] text-white"
            >
              Create Profile <ArrowRight className="ml-1 w-4 h-4" />
            </Button>
          </div>
        )}

        {/* Opportunities */}
        <h2 className="text-lg font-bold text-gray-800 mb-4">
          Featured Opportunities
        </h2>
        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#1E5AA8]" />
          </div>
        ) : featured.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <p>No opportunities available yet.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((opp) => (
              <OpportunityCard key={String(opp.id)} opportunity={opp} />
            ))}
          </div>
        )}
        <div className="text-center mt-8">
          <Button
            onClick={() => navigate("/opportunities")}
            variant="outline"
            className="border-[#1E5AA8] text-[#1E5AA8] hover:bg-[#1E5AA8] hover:text-white"
          >
            Browse All Opportunities <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
      <Footer />
    </div>
  );
}
