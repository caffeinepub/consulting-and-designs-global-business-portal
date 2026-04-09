import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import type { Opportunity } from "../backend.d";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import OpportunityCard from "../components/OpportunityCard";
import { Input } from "../components/ui/input";
import { useActor } from "../hooks/useActor";

const INDUSTRIES = [
  "All",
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

export default function OpportunitiesPage() {
  const { actor } = useActor();
  const [opportunities, setOpportunities] = useState<
    Array<Opportunity & { id: bigint }>
  >([]);
  const [search, setSearch] = useState("");
  const [activeIndustry, setActiveIndustry] = useState("All");

  useEffect(() => {
    if (!actor) return;
    actor
      .getAllActiveOpportunities()
      .then((opps) => {
        setOpportunities(opps.map((o, i) => ({ ...o, id: BigInt(i) })));
      })
      .catch(() => {});
  }, [actor]);

  const filtered = opportunities.filter((o) => {
    const matchIndustry =
      activeIndustry === "All" || o.industry === activeIndustry;
    const matchSearch =
      search === "" ||
      o.title.toLowerCase().includes(search.toLowerCase()) ||
      o.description.toLowerCase().includes(search.toLowerCase()) ||
      o.country.toLowerCase().includes(search.toLowerCase());
    return matchIndustry && matchSearch;
  });

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="bg-[#0B1F3A] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Global Business Opportunities
          </h1>
          <p className="text-blue-200">
            Discover, connect, and grow with partners worldwide
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-8">
          <div className="flex flex-wrap gap-2">
            {INDUSTRIES.map((ind) => (
              <button
                type="button"
                key={ind}
                onClick={() => setActiveIndustry(ind)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  activeIndustry === ind
                    ? "bg-[#1E5AA8] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {ind}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search opportunities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <Search className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-lg">No opportunities found</p>
            <p className="text-sm">Try adjusting your filters or search term</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-gray-500 mb-6">
              {filtered.length} opportunit{filtered.length === 1 ? "y" : "ies"}{" "}
              found
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((opp) => (
                <OpportunityCard key={String(opp.id)} opportunity={opp} />
              ))}
            </div>
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}
