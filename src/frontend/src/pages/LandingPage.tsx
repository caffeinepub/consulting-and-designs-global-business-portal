import {
  ArrowRight,
  Briefcase,
  ChevronRight,
  Globe,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { Opportunity } from "../backend.d";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import OpportunityCard from "../components/OpportunityCard";
import { Button } from "../components/ui/button";
import { useActor } from "../hooks/useActor";

export default function LandingPage() {
  const navigate = useNavigate();
  const { actor } = useActor();
  const [opportunities, setOpportunities] = useState<
    Array<Opportunity & { id: bigint }>
  >([]);

  useEffect(() => {
    if (!actor) return;
    actor
      .getAllActiveOpportunities()
      .then((opps) => {
        const withIds = opps.map((o, i) => ({ ...o, id: BigInt(i) }));
        setOpportunities(withIds.slice(0, 6));
      })
      .catch(() => {});
  }, [actor]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative min-h-[600px] flex items-center"
        style={{
          background:
            "linear-gradient(135deg, #0B1F3A 0%, #1E5AA8 60%, #0B2D5E 100%)",
        }}
      >
        {/* Background pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        {/* Globe decoration */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 flex items-center justify-center opacity-20">
          <Globe className="w-96 h-96 text-white" strokeWidth={0.5} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            {/* Highlighted "Trusted By" Badge */}
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="flex items-center gap-2 bg-[#C49A2C] text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg border-2 border-yellow-300">
                <Star className="w-4 h-4 text-white fill-white" />
                Trusted by Businesses in
                <span className="bg-white text-[#C49A2C] font-extrabold px-2 py-0.5 rounded-full text-sm ml-1">
                  101 Countries
                </span>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Consulting and Designs Global Business Portal
            </h1>
            <p className="text-base font-semibold text-[#C49A2C] mb-4 tracking-wide uppercase">
              AI Technology Driven
            </p>
            <p className="text-lg text-blue-100 mb-8 leading-relaxed">
              The world's leading portal for business opportunity providers and
              seekers. Register your opportunity or discover your next venture —
              all in one place.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => navigate("/register")}
                className="bg-[#C49A2C] hover:bg-[#B88A2A] text-white font-semibold px-8 py-3 h-auto text-base rounded-lg"
              >
                Register as Provider
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button
                onClick={() => navigate("/opportunities")}
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-[#1E5AA8] font-semibold px-8 py-3 h-auto text-base rounded-lg bg-transparent"
              >
                Explore Opportunities
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#1E5AA8] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { label: "Registered Users", value: "35,000+" },
              { label: "Active Listings", value: "12,500+" },
              { label: "Countries", value: "101+" },
              { label: "Connections Made", value: "8,000+" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl md:text-3xl font-bold text-[#C49A2C]">
                  {s.value}
                </div>
                <div className="text-sm text-blue-200 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Paths */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Platform Paths
            </h2>
            <p className="text-gray-500">
              Choose your journey — provider or seeker
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Provider Card */}
            <div className="bg-[#1E5AA8] rounded-2xl p-8 text-white">
              <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mb-6">
                <Briefcase className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2">
                Business Opportunity Provider
              </h3>
              <p className="text-blue-200 mb-6">
                Share your opportunity with qualified seekers worldwide
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Post Your Ventures",
                  "Find Global Investors",
                  "Grow Internationally",
                  "Manage Your Listings",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-blue-100"
                  >
                    <ChevronRight className="w-4 h-4 text-[#C49A2C]" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => navigate("/register")}
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-[#1E5AA8] bg-transparent font-semibold"
              >
                Post an Opportunity
              </Button>
            </div>

            {/* Seeker Card */}
            <div className="bg-[#C49A2C] rounded-2xl p-8 text-white">
              <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2">
                Business Opportunity Seeker
              </h3>
              <p className="text-yellow-100 mb-6">
                Discover and connect with the right opportunity for you
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Discover Investments",
                  "Partner & Trade Globally",
                  "Scale Your Operations",
                  "Track Your Applications",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-yellow-50"
                  >
                    <ChevronRight className="w-4 h-4 text-white" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => navigate("/opportunities")}
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-[#C49A2C] bg-transparent font-semibold"
              >
                Browse Listings
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Opportunities */}
      {opportunities.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  Current Opportunities
                </h2>
                <p className="text-gray-500 mt-1">
                  Explore the latest global business listings
                </p>
              </div>
              <Link to="/opportunities">
                <Button
                  variant="outline"
                  className="border-[#1E5AA8] text-[#1E5AA8] hover:bg-[#1E5AA8] hover:text-white"
                >
                  View All <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {opportunities.map((opp) => (
                <OpportunityCard key={String(opp.id)} opportunity={opp} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Register Your Role",
                desc: "Sign up as a Provider to list your opportunity, or as a Seeker to explore listings.",
                icon: <Users className="w-6 h-6" />,
              },
              {
                step: "02",
                title: "Connect & Explore",
                desc: "Browse through global listings filtered by industry, country, and investment range.",
                icon: <Globe className="w-6 h-6" />,
              },
              {
                step: "03",
                title: "Grow Globally",
                desc: "Express interest, connect with partners, and take your business to the next level.",
                icon: <TrendingUp className="w-6 h-6" />,
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-[#1E5AA8] rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  {item.icon}
                </div>
                <div className="text-xs font-bold text-[#C49A2C] tracking-widest mb-2">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
