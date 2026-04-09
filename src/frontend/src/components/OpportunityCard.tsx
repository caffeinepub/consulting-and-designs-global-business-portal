import { MapPin, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import type { Opportunity } from "../backend.d";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

interface Props {
  opportunity: Opportunity & { id: bigint };
}

const industryColors: Record<string, string> = {
  Technology: "bg-blue-100 text-blue-700",
  Finance: "bg-green-100 text-green-700",
  Healthcare: "bg-red-100 text-red-700",
  Manufacturing: "bg-orange-100 text-orange-700",
  Retail: "bg-purple-100 text-purple-700",
  Energy: "bg-yellow-100 text-yellow-700",
  Agriculture: "bg-lime-100 text-lime-700",
  Other: "bg-gray-100 text-gray-700",
};

export default function OpportunityCard({ opportunity }: Props) {
  const colorClass =
    industryColors[opportunity.industry] || industryColors.Other;
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-gray-900 text-base leading-tight">
            {opportunity.title}
          </h3>
          <span
            className={`text-xs font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${colorClass}`}
          >
            {opportunity.industry}
          </span>
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
          <MapPin className="w-3 h-3" />
          <span>{opportunity.country}</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
          <Tag className="w-3 h-3" />
          <span className="capitalize">
            {opportunity.opportunityType.replace(/_/g, " ")}
          </span>
        </div>
        <p className="text-sm text-gray-600 line-clamp-3 mb-4">
          {opportunity.description}
        </p>
        {(opportunity.investmentRangeMin > 0n ||
          opportunity.investmentRangeMax > 0n) && (
          <p className="text-xs text-gray-500 mb-3">
            Investment: $
            {Number(opportunity.investmentRangeMin).toLocaleString()} – $
            {Number(opportunity.investmentRangeMax).toLocaleString()}
          </p>
        )}
      </div>
      <Link to={`/opportunities/${opportunity.id}`}>
        <Button
          variant="outline"
          className="w-full border-[#1E5AA8] text-[#1E5AA8] hover:bg-[#1E5AA8] hover:text-white mt-auto"
          size="sm"
        >
          View Details
        </Button>
      </Link>
    </div>
  );
}
