import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import Navbar from "../components/Navbar";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function SeekerProfilePage() {
  const { actor } = useActor();
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    companyName: "",
    bio: "",
    country: "",
    industries: "",
    investmentCapacity: "",
    website: "",
  });

  useEffect(() => {
    if (!actor || !identity) return;
    actor
      .getSeekerProfile(identity.getPrincipal())
      .then((p) => {
        if (p)
          setForm({
            companyName: p.companyName,
            bio: p.bio,
            country: p.country,
            industries: p.industries,
            investmentCapacity:
              p.investmentCapacity > 0n ? String(p.investmentCapacity) : "",
            website: p.website,
          });
      })
      .catch(() => {});
  }, [actor, identity]);

  const update = (key: string, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSave = async () => {
    if (!form.companyName.trim()) {
      toast.error("Company name is required");
      return;
    }
    if (!actor || !identity) {
      toast.error("Not connected");
      return;
    }
    setSubmitting(true);
    try {
      await actor.createOrUpdateSeekerProfile({
        seekerId: identity.getPrincipal(),
        companyName: form.companyName,
        bio: form.bio,
        country: form.country,
        industries: form.industries,
        investmentCapacity: BigInt(Number(form.investmentCapacity) || 0),
        website: form.website,
      });
      toast.success("Profile saved!");
      navigate("/dashboard/seeker");
    } catch {
      toast.error("Failed to save profile");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <button
          type="button"
          onClick={() => navigate("/dashboard/seeker")}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>
        <div className="bg-white rounded-2xl border border-gray-200 p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Your Seeker Profile
          </h1>
          <div className="space-y-5">
            <div>
              <Label htmlFor="companyName">Company / Your Name *</Label>
              <Input
                id="companyName"
                value={form.companyName}
                onChange={(e) => update("companyName", e.target.value)}
                placeholder="Your company or full name"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                value={form.bio}
                onChange={(e) => update("bio", e.target.value)}
                placeholder="Brief description of your background and investment goals..."
                rows={3}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                value={form.country}
                onChange={(e) => update("country", e.target.value)}
                placeholder="e.g. United States"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="industries">Industries of Interest</Label>
              <Input
                id="industries"
                value={form.industries}
                onChange={(e) => update("industries", e.target.value)}
                placeholder="e.g. Technology, Finance, Healthcare"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="capacity">Investment Capacity (USD)</Label>
              <Input
                id="capacity"
                type="number"
                value={form.investmentCapacity}
                onChange={(e) => update("investmentCapacity", e.target.value)}
                placeholder="500000"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="website">Website (optional)</Label>
              <Input
                id="website"
                value={form.website}
                onChange={(e) => update("website", e.target.value)}
                placeholder="https://yourcompany.com"
                className="mt-1"
              />
            </div>
          </div>
          <Button
            onClick={handleSave}
            disabled={submitting}
            className="mt-6 w-full bg-[#C49A2C] hover:bg-[#B88A2A] text-white font-semibold py-3 h-auto"
          >
            {submitting ? "Saving..." : "Save Profile"}
          </Button>
        </div>
      </div>
    </div>
  );
}
