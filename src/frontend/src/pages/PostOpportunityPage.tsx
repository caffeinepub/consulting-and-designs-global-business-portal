import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import Navbar from "../components/Navbar";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
import { useActor } from "../hooks/useActor";

const INDUSTRIES = [
  "Technology",
  "Finance",
  "Healthcare",
  "Manufacturing",
  "Retail",
  "Energy",
  "Agriculture",
  "Skilling",
  "Education",
  "Edtech",
  "Placement & Job Provider",
  "Counseling",
  "FMCG",
  "Expert Consultation",
  "Fintech",
  "Accounting & Taxation",
  "Business Registration & Compliances",
  "Animation & IT Services",
  "Business Mentorship",
  "Startup Investor",
  "Manufacturer",
  "AI",
  "Other Businesses",
];
const OPP_TYPES = [
  { value: "franchise", label: "Franchise" },
  { value: "partnership", label: "Partnership" },
  { value: "distribution", label: "Distribution" },
  { value: "investment", label: "Investment" },
  { value: "joint_venture", label: "Joint Venture" },
  { value: "licensing", label: "Licensing" },
];

export default function PostOpportunityPage() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const { actor } = useActor();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    industry: "",
    opportunityType: "",
    country: "",
    investmentRangeMin: "",
    investmentRangeMax: "",
    contactEmail: "",
  });

  const update = (key: string, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const validate = () => {
    if (!form.title.trim()) {
      toast.error("Title is required");
      return false;
    }
    if (!form.description.trim()) {
      toast.error("Description is required");
      return false;
    }
    if (!form.industry) {
      toast.error("Industry is required");
      return false;
    }
    if (!form.opportunityType) {
      toast.error("Opportunity type is required");
      return false;
    }
    if (!form.country.trim()) {
      toast.error("Country is required");
      return false;
    }
    if (!form.contactEmail.trim()) {
      toast.error("Contact email is required");
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validate() || !actor) return;
    setSubmitting(true);
    try {
      await actor.createOpportunity(
        form.title,
        form.description,
        form.industry,
        form.opportunityType,
        form.country,
        BigInt(Number(form.investmentRangeMin) || 0),
        BigInt(Number(form.investmentRangeMax) || 0),
        form.contactEmail,
      );
      toast.success("Opportunity posted successfully!");
      navigate("/dashboard/provider");
    } catch {
      toast.error("Failed to post opportunity");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <button
          type="button"
          onClick={() => navigate("/dashboard/provider")}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>
        <div className="bg-white rounded-2xl border border-gray-200 p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            {isEdit ? "Edit" : "Post New"} Opportunity
          </h1>
          <div className="space-y-5">
            <div>
              <Label htmlFor="title">Opportunity Title *</Label>
              <Input
                id="title"
                value={form.title}
                onChange={(e) => update("title", e.target.value)}
                placeholder="e.g. FinTech Franchise Opportunity in Southeast Asia"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
                placeholder="Describe your business opportunity in detail..."
                rows={5}
                className="mt-1"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Industry *</Label>
                <Select
                  value={form.industry}
                  onValueChange={(v) => update("industry", v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {INDUSTRIES.map((i) => (
                      <SelectItem key={i} value={i}>
                        {i}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Opportunity Type *</Label>
                <Select
                  value={form.opportunityType}
                  onValueChange={(v) => update("opportunityType", v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {OPP_TYPES.map((t) => (
                      <SelectItem key={t.value} value={t.value}>
                        {t.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="country">Country / Region *</Label>
              <Input
                id="country"
                value={form.country}
                onChange={(e) => update("country", e.target.value)}
                placeholder="e.g. Singapore"
                className="mt-1"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="minInv">Min Investment (USD)</Label>
                <Input
                  id="minInv"
                  type="number"
                  value={form.investmentRangeMin}
                  onChange={(e) => update("investmentRangeMin", e.target.value)}
                  placeholder="50000"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="maxInv">Max Investment (USD)</Label>
                <Input
                  id="maxInv"
                  type="number"
                  value={form.investmentRangeMax}
                  onChange={(e) => update("investmentRangeMax", e.target.value)}
                  placeholder="500000"
                  className="mt-1"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="email">Contact Email *</Label>
              <Input
                id="email"
                type="email"
                value={form.contactEmail}
                onChange={(e) => update("contactEmail", e.target.value)}
                placeholder="contact@company.com"
                className="mt-1"
              />
            </div>
          </div>
          <div className="flex gap-3 mt-8">
            <Button
              onClick={handleSubmit}
              disabled={submitting}
              className="flex-1 bg-[#1E5AA8] hover:bg-[#1a4f9a] text-white font-semibold py-3 h-auto"
            >
              {submitting
                ? "Posting..."
                : isEdit
                  ? "Update Opportunity"
                  : "Post Opportunity"}
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/dashboard/provider")}
              className="px-6"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
