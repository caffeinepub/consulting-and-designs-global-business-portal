import { Briefcase, ChevronRight, Globe, Users } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import Navbar from "../components/Navbar";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

type Role = "provider" | "seeker" | null;

export default function RegisterPage() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const isLoggedIn = !!identity && !identity.getPrincipal().isAnonymous();
  const { actor } = useActor();
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>(null);
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleRegister = async () => {
    if (!name.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (!actor) {
      toast.error("Not connected");
      return;
    }
    setSubmitting(true);
    try {
      await actor.saveCallerUserProfile({ name, role: role! });
      toast.success("Profile saved successfully!");
      if (role === "provider") navigate("/dashboard/provider");
      else navigate("/dashboard/seeker");
    } catch {
      toast.error("Failed to save profile. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-[#1E5AA8] rounded-full flex items-center justify-center mx-auto mb-4">
            <Globe className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">
            Join Global Connect
          </h1>
          <p className="text-gray-500 mt-2">
            Register as a Provider or Seeker to get started
          </p>
        </div>

        {!isLoggedIn && (
          <div className="bg-white rounded-2xl shadow p-8 text-center">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              Step 1: Authenticate
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Login with Internet Identity to create your profile
            </p>
            <Button
              onClick={login}
              disabled={isLoggingIn}
              className="bg-[#1E5AA8] hover:bg-[#1a4f9a] text-white px-8 py-3 h-auto font-semibold"
            >
              {isLoggingIn ? "Connecting..." : "Login with Internet Identity"}
            </Button>
          </div>
        )}

        {isLoggedIn && !role && (
          <div className="bg-white rounded-2xl shadow p-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-6 text-center">
              Step 2: Choose Your Role
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setRole("provider")}
                className="border-2 border-gray-200 hover:border-[#1E5AA8] rounded-xl p-6 text-left transition-colors group"
              >
                <div className="w-12 h-12 bg-[#1E5AA8] rounded-full flex items-center justify-center mb-4 group-hover:bg-[#1a4f9a]">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">
                  Opportunity Provider
                </h3>
                <p className="text-sm text-gray-500">
                  I have a business opportunity to share with global seekers
                </p>
                <div className="flex items-center gap-1 mt-4 text-[#1E5AA8] text-sm font-medium">
                  Register as Provider <ChevronRight className="w-4 h-4" />
                </div>
              </button>
              <button
                type="button"
                onClick={() => setRole("seeker")}
                className="border-2 border-gray-200 hover:border-[#C49A2C] rounded-xl p-6 text-left transition-colors group"
              >
                <div className="w-12 h-12 bg-[#C49A2C] rounded-full flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">
                  Opportunity Seeker
                </h3>
                <p className="text-sm text-gray-500">
                  I am looking for business opportunities to invest in or
                  partner with
                </p>
                <div className="flex items-center gap-1 mt-4 text-[#C49A2C] text-sm font-medium">
                  Register as Seeker <ChevronRight className="w-4 h-4" />
                </div>
              </button>
            </div>
          </div>
        )}

        {isLoggedIn && role && (
          <div className="bg-white rounded-2xl shadow p-8">
            <button
              type="button"
              onClick={() => setRole(null)}
              className="text-sm text-gray-400 hover:text-gray-600 mb-4"
            >
              &larr; Change role
            </button>
            <h2 className="text-lg font-semibold text-gray-800 mb-6">
              Complete Your {role === "provider" ? "Provider" : "Seeker"}{" "}
              Profile
            </h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name / Company Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name or company name"
                  className="mt-1"
                />
              </div>
            </div>
            <Button
              onClick={handleRegister}
              disabled={submitting}
              className="mt-6 w-full bg-[#1E5AA8] hover:bg-[#1a4f9a] text-white font-semibold py-3 h-auto"
            >
              {submitting ? "Saving..." : "Complete Registration"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
